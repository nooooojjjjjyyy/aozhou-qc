from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from datetime import datetime

class Base(DeclarativeBase):
    pass

from app.models.user import User
from app.models.component import ProductLine, Component
from app.models.process_route import ProcessRoute, ProcessStep
from app.models.itp import ITP, ITPItem
from app.models.job_log import JobLog, JobLogStep, WeldingInspection, Attachment, AssemblyID
from app.models.workshop import Workshop
