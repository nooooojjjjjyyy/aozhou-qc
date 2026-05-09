from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from sqlalchemy.orm import selectinload
from datetime import date
from app.database import get_db
from app.models.itp import ITP, ITPItem
from app.schemas.job_log import ITPOut, ITPCreate, ITPUpdate, ITPItemCreate, ITPItemOut
from app.deps import current_user
from app.models.user import User

router = APIRouter(prefix="/itps", tags=["itp"])

# QA/QC No generation
async def generate_qa_qc_no(db: AsyncSession) -> str:
    today = date.today().strftime("%Y%m%d")
    prefix = f"PRS-{today}-"
    result = await db.execute(
        select(func.max(ITP.qa_qc_no)).where(ITP.qa_qc_no.like(f"{prefix}%"))
    )
    last = result.scalar()
    if last:
        seq = int(last[-4:]) + 1
    else:
        seq = 1
    return f"{prefix}{seq:04d}"

@router.get("", response_model=list[ITPOut])
async def list_itps(
    status: str | None = Query(None), q: str | None = Query(None),
    db: AsyncSession = Depends(get_db),
):
    query = select(ITP).options(selectinload(ITP.items))
    if status: query = query.where(ITP.status == status)
    if q: query = query.where(ITP.qa_qc_no.contains(q) | ITP.project_name.contains(q))
    result = await db.execute(query.order_by(ITP.created_at.desc()))
    return result.scalars().all()

@router.post("", response_model=ITPOut, status_code=201)
async def create_itp(body: ITPCreate, db: AsyncSession = Depends(get_db), user: User = Depends(current_user)):
    qa_qc_no = await generate_qa_qc_no(db)
    itp = ITP(qa_qc_no=qa_qc_no, project_name=body.project_name, inspector_id=body.inspector_id,
              description=body.description, created_by=user.id)
    db.add(itp); await db.commit(); await db.refresh(itp)
    return await _load_itp(itp.id, db)

@router.get("/{itp_id}", response_model=ITPOut)
async def get_itp(itp_id: int, db: AsyncSession = Depends(get_db)):
    return await _load_itp(itp_id, db)

@router.patch("/{itp_id}", response_model=ITPOut)
async def update_itp(itp_id: int, body: ITPUpdate, db: AsyncSession = Depends(get_db), _=Depends(current_user)):
    itp = await _get_itp(itp_id, db)
    if body.project_name is not None: itp.project_name = body.project_name
    if body.inspector_id is not None: itp.inspector_id = body.inspector_id
    if body.description is not None: itp.description = body.description
    await db.commit()
    return await _load_itp(itp_id, db)

@router.delete("/{itp_id}", status_code=204)
async def delete_itp(itp_id: int, db: AsyncSession = Depends(get_db), _=Depends(current_user)):
    itp = await _get_itp(itp_id, db)
    if itp.status != "draft": raise HTTPException(400, "Only draft ITPs can be deleted")
    await db.delete(itp); await db.commit()

@router.post("/{itp_id}/items", response_model=ITPItemOut, status_code=201)
async def add_item(itp_id: int, body: ITPItemCreate, db: AsyncSession = Depends(get_db), _=Depends(current_user)):
    await _get_itp(itp_id, db)
    import json
    item = ITPItem(itp_id=itp_id, component_id=body.component_id, process_route_id=body.process_route_id,
                   selected_step_ids=json.dumps(body.selected_step_ids), qty=body.qty)
    db.add(item); await db.commit(); await db.refresh(item)
    return item

@router.delete("/{itp_id}/items/{item_id}", status_code=204)
async def delete_item(itp_id: int, item_id: int, db: AsyncSession = Depends(get_db), _=Depends(current_user)):
    result = await db.execute(select(ITPItem).where(ITPItem.id == item_id, ITPItem.itp_id == itp_id))
    item = result.scalar_one_or_none()
    if not item: raise HTTPException(404, "Not found")
    await db.delete(item); await db.commit()

@router.post("/{itp_id}/close", response_model=ITPOut)
async def close_itp(itp_id: int, db: AsyncSession = Depends(get_db), _=Depends(current_user)):
    itp = await _get_itp(itp_id, db)
    itp.status = "closed"
    await db.commit()
    return await _load_itp(itp_id, db)

async def _get_itp(itp_id: int, db: AsyncSession) -> ITP:
    result = await db.execute(select(ITP).where(ITP.id == itp_id))
    itp = result.scalar_one_or_none()
    if not itp: raise HTTPException(404, "ITP not found")
    return itp

async def _load_itp(itp_id: int, db: AsyncSession) -> ITPOut:
    result = await db.execute(
        select(ITP).options(selectinload(ITP.items)).where(ITP.id == itp_id)
    )
    return result.scalar_one()
