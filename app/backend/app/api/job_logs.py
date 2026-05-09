import json
from datetime import date, datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from app.database import get_db
from app.models.job_log import JobLog, JobLogStep, WeldingInspection, AssemblyID
from app.models.itp import ITP
from app.models.user import User
from app.schemas.job_log import (
    JobLogOut, JobLogCreate, JobLogUpdate, JobLogStepCreate, SignStepRequest,
    WeldingInspectionCreate, WeldingInspectionOut, PunchListItem,
    AssemblyIDCreate, AssemblyIDOut,
)
from app.deps import current_user

router = APIRouter(tags=["job-logs"])


@router.get("/job-logs", response_model=list[JobLogOut])
async def list_job_logs(
    itp_id: int | None = Query(None),
    date_from: str | None = Query(None),
    date_to: str | None = Query(None),
    db: AsyncSession = Depends(get_db),
):
    q = select(JobLog).options(
        selectinload(JobLog.steps).selectinload(JobLogStep.welding_inspection),
        selectinload(JobLog.assembly_ids),
    )
    if itp_id: q = q.where(JobLog.itp_id == itp_id)
    if date_from: q = q.where(JobLog.log_date >= date.fromisoformat(date_from))
    if date_to: q = q.where(JobLog.log_date <= date.fromisoformat(date_to))
    result = await db.execute(q.order_by(JobLog.created_at.desc()))
    return result.scalars().all()


@router.get("/job-logs/{log_id}", response_model=JobLogOut)
async def get_job_log(log_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(JobLog).options(
            selectinload(JobLog.steps).selectinload(JobLogStep.welding_inspection),
            selectinload(JobLog.assembly_ids),
        ).where(JobLog.id == log_id)
    )
    jl = result.scalar_one_or_none()
    if not jl: raise HTTPException(404, "Not found")
    return jl


@router.post("/job-logs", response_model=JobLogOut, status_code=201)
async def create_job_log(body: JobLogCreate, db: AsyncSession = Depends(get_db), user: User = Depends(current_user)):
    create_data = body.model_dump(exclude={"steps", "assembly_ids"})
    create_data["log_date"] = date.fromisoformat(create_data.pop("log_date"))
    jl = JobLog(**create_data)
    db.add(jl)
    await db.flush()

    for s in body.steps:
        db.add(JobLogStep(
            job_log_id=jl.id, process_step_id=s.process_step_id,
            result=s.result, remark=s.remark, photos=json.dumps(s.photos),
        ))

    for a in body.assembly_ids:
        db.add(AssemblyID(job_log_id=jl.id, **a.model_dump()))

    # Determine overall result if no explicit result
    if body.steps:
        all_pass = all(s.result == "pass" for s in body.steps)
        any_fail = any(s.result == "fail" for s in body.steps)
        if all_pass: jl.overall_result = "pass"
        elif any_fail: jl.overall_result = "fail"

    await db.commit()
    result = await db.execute(
        select(JobLog).options(
            selectinload(JobLog.steps).selectinload(JobLogStep.welding_inspection),
            selectinload(JobLog.assembly_ids),
        ).where(JobLog.id == jl.id)
    )
    return result.scalar_one()


@router.patch("/job-logs/{log_id}", response_model=JobLogOut)
async def update_job_log(log_id: int, body: JobLogUpdate, db: AsyncSession = Depends(get_db), _=Depends(current_user)):
    result = await db.execute(
        select(JobLog).options(
            selectinload(JobLog.steps).selectinload(JobLogStep.welding_inspection),
            selectinload(JobLog.assembly_ids),
        ).where(JobLog.id == log_id)
    )
    jl = result.scalar_one_or_none()
    if not jl: raise HTTPException(404, "Not found")
    update_data = body.model_dump(exclude_none=True)
    for k, v in update_data.items():
        setattr(jl, k, v)
    await db.commit()
    await db.refresh(jl)
    return jl


@router.post("/job-logs/{log_id}/assembly-ids", response_model=AssemblyIDOut, status_code=201)
async def add_assembly_id(log_id: int, body: AssemblyIDCreate, db: AsyncSession = Depends(get_db), _=Depends(current_user)):
    a = AssemblyID(job_log_id=log_id, **body.model_dump())
    db.add(a)
    await db.commit()
    await db.refresh(a)
    return a


@router.delete("/assembly-ids/{aid}", status_code=204)
async def delete_assembly_id(aid: int, db: AsyncSession = Depends(get_db), _=Depends(current_user)):
    result = await db.execute(select(AssemblyID).where(AssemblyID.id == aid))
    a = result.scalar_one_or_none()
    if not a: raise HTTPException(404, "Not found")
    await db.delete(a)
    await db.commit()


@router.post("/job-logs/{log_id}/steps/{step_id}/sign")
async def sign_step(
    log_id: int, step_id: int, body: SignStepRequest,
    db: AsyncSession = Depends(get_db), user: User = Depends(current_user),
):
    result = await db.execute(
        select(JobLogStep).where(JobLogStep.id == step_id, JobLogStep.job_log_id == log_id)
    )
    step = result.scalar_one_or_none()
    if not step: raise HTTPException(404, "Step not found")
    step.result = body.result
    step.remark = body.remark
    step.photos = json.dumps(body.photos)
    step.signed_by = user.id
    step.signed_at = datetime.now(timezone.utc)
    await db.commit()
    return {"ok": True}


@router.post("/job-log-steps/{step_id}/welding", response_model=WeldingInspectionOut, status_code=201)
async def create_welding_inspection(
    step_id: int, body: WeldingInspectionCreate,
    db: AsyncSession = Depends(get_db), user: User = Depends(current_user),
):
    wi = WeldingInspection(job_log_step_id=step_id, inspector_id=user.id,
                           inspected_at=datetime.now(timezone.utc), **body.model_dump(exclude_none=True))
    db.add(wi); await db.commit(); await db.refresh(wi)
    return wi


@router.get("/welding-inspections", response_model=list[WeldingInspectionOut])
async def list_welding_inspections(
    log_id: int | None = Query(None),
    db: AsyncSession = Depends(get_db),
):
    q = select(WeldingInspection)
    if log_id:
        q = q.join(JobLogStep).where(JobLogStep.job_log_id == log_id)
    result = await db.execute(q.order_by(WeldingInspection.inspected_at.desc()))
    return result.scalars().all()


@router.get("/welding-inspections/{wi_id}", response_model=WeldingInspectionOut)
async def get_welding_inspection(wi_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(WeldingInspection).where(WeldingInspection.id == wi_id))
    wi = result.scalar_one_or_none()
    if not wi: raise HTTPException(404, "Not found")
    return wi


@router.get("/punch-list", response_model=list[PunchListItem])
async def punch_list(itp_id: int | None = Query(None), db: AsyncSession = Depends(get_db)):
    from app.models.process_route import ProcessStep
    q = (select(JobLogStep, JobLog, ITP, ProcessStep)
         .join(JobLog, JobLogStep.job_log_id == JobLog.id)
         .join(ITP, JobLog.itp_id == ITP.id)
         .join(ProcessStep, JobLogStep.process_step_id == ProcessStep.id)
         .where(JobLogStep.result == "fail"))
    if itp_id: q = q.where(JobLog.itp_id == itp_id)
    result = await db.execute(q.order_by(JobLogStep.signed_at.desc()))
    rows = result.all()
    return [
        PunchListItem(
            step_id=step.id, job_log_id=jl.id, itp_id=itp.id, qa_qc_no=itp.qa_qc_no,
            process_step_code=ps.code, process_step_name=ps.name_zh, result=step.result,
            remark=step.remark, log_date=str(jl.log_date), inspector_name="",
        )
        for step, jl, itp, ps in rows
    ]


@router.post("/uploads")
async def upload_file():
    raise HTTPException(501, "File upload not yet implemented")
