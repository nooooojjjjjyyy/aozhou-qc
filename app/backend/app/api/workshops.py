from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.database import get_db
from app.models.workshop import Workshop
from app.schemas.workshop import WorkshopOut, WorkshopCreate, WorkshopUpdate
from app.deps import current_user

router = APIRouter(tags=["workshops"])


@router.get("/workshops", response_model=list[WorkshopOut])
async def list_workshops(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Workshop).order_by(Workshop.code))
    return result.scalars().all()


@router.post("/workshops", response_model=WorkshopOut, status_code=201)
async def create_workshop(body: WorkshopCreate, db: AsyncSession = Depends(get_db), _=Depends(current_user)):
    ws = Workshop(**body.model_dump())
    db.add(ws)
    await db.commit()
    await db.refresh(ws)
    return ws


@router.patch("/workshops/{ws_id}", response_model=WorkshopOut)
async def update_workshop(ws_id: int, body: WorkshopUpdate, db: AsyncSession = Depends(get_db), _=Depends(current_user)):
    result = await db.execute(select(Workshop).where(Workshop.id == ws_id))
    ws = result.scalar_one_or_none()
    if not ws:
        raise HTTPException(404, "Not found")
    if body.name is not None:
        ws.name = body.name
    if body.description is not None:
        ws.description = body.description
    await db.commit()
    await db.refresh(ws)
    return ws


@router.delete("/workshops/{ws_id}", status_code=204)
async def delete_workshop(ws_id: int, db: AsyncSession = Depends(get_db), _=Depends(current_user)):
    result = await db.execute(select(Workshop).where(Workshop.id == ws_id))
    ws = result.scalar_one_or_none()
    if not ws:
        raise HTTPException(404, "Not found")
    await db.delete(ws)
    await db.commit()
