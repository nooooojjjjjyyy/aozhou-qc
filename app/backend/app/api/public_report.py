from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from app.database import get_db
from app.models.job_log import JobLog, JobLogStep
from app.models.itp import ITP, ITPItem
from app.models.workshop import Workshop
from app.models.process_route import ProcessStep
from app.models.user import User
from pydantic import BaseModel
from datetime import date


router = APIRouter(tags=["public-report"])


class CombinedReportItem(BaseModel):
    itp_id: int
    qa_qc_no: str
    project_name: str
    log_id: int
    log_date: str
    part_number: str | None = None
    workshop_name: str | None = None
    inspector_name: str | None = None
    overall_result: str
    approval_status: str
    inspection_desc: str | None = None
    recommendation: str | None = None
    step_count: int = 0
    pass_count: int = 0
    fail_count: int = 0
    model_config = {"from_attributes": True}


@router.get("/public/combined-report", response_model=list[CombinedReportItem])
async def combined_report(
    itp_id: int | None = Query(None),
    date_from: str | None = Query(None),
    date_to: str | None = Query(None),
    result: str | None = Query(None),
    db: AsyncSession = Depends(get_db),
):
    """Public endpoint — no auth required. Returns combined ITP + JobLog data."""
    q = (
        select(JobLog, ITP, User, Workshop)
        .join(ITP, JobLog.itp_id == ITP.id)
        .outerjoin(User, JobLog.inspector_id == User.id)
        .outerjoin(Workshop, JobLog.workshop_id == Workshop.id)
        .options(
            selectinload(JobLog.steps),
        )
        .order_by(JobLog.log_date.desc())
    )
    if itp_id:
        q = q.where(JobLog.itp_id == itp_id)
    if date_from:
        q = q.where(JobLog.log_date >= date.fromisoformat(date_from))
    if date_to:
        q = q.where(JobLog.log_date <= date.fromisoformat(date_to))
    if result:
        q = q.where(JobLog.overall_result == result)

    res = await db.execute(q)
    rows = res.unique().all()

    items = []
    for jl, itp, user, workshop in rows:
        steps = jl.steps or []
        items.append(CombinedReportItem(
            itp_id=itp.id,
            qa_qc_no=itp.qa_qc_no,
            project_name=itp.project_name,
            log_id=jl.id,
            log_date=str(jl.log_date),
            part_number=jl.part_number,
            workshop_name=workshop.name if workshop else None,
            inspector_name=user.display_name if user else None,
            overall_result=jl.overall_result,
            approval_status=jl.approval_status,
            inspection_desc=jl.inspection_desc,
            recommendation=jl.recommendation,
            step_count=len(steps),
            pass_count=sum(1 for s in steps if s.result == "pass"),
            fail_count=sum(1 for s in steps if s.result == "fail"),
        ))
    return items
