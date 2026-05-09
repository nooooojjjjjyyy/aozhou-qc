from sqlalchemy import String, DateTime, ForeignKey, Date, Text, Numeric, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.sql import func
from datetime import datetime, date
from app.models import Base


class JobLog(Base):
    __tablename__ = "job_logs"

    id: Mapped[int] = mapped_column(primary_key=True)
    itp_id: Mapped[int] = mapped_column(ForeignKey("itps.id"), nullable=False)
    itp_item_id: Mapped[int] = mapped_column(ForeignKey("itp_items.id"), nullable=False)
    log_date: Mapped[date] = mapped_column(Date, nullable=False)
    inspector_id: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False)
    workshop_id: Mapped[int | None] = mapped_column(ForeignKey("workshops.id"), nullable=True)
    part_number: Mapped[str | None] = mapped_column(String(100), nullable=True)
    traceability_number: Mapped[str | None] = mapped_column(String(200), nullable=True)
    overall_result: Mapped[str] = mapped_column(String(20), default="pending")
    inspection_desc: Mapped[str | None] = mapped_column(Text, nullable=True)
    inspection_desc_en: Mapped[str | None] = mapped_column(Text, nullable=True)
    recommendation: Mapped[str | None] = mapped_column(Text, nullable=True)
    recommendation_en: Mapped[str | None] = mapped_column(Text, nullable=True)
    remark: Mapped[str | None] = mapped_column(Text, nullable=True)
    approval_status: Mapped[str] = mapped_column(String(20), default="pending")
    rectification_result: Mapped[str | None] = mapped_column(String(40), nullable=True)
    is_welding_inspection: Mapped[bool] = mapped_column(Boolean, default=False)
    nl_review_required: Mapped[bool] = mapped_column(Boolean, default=False)
    qc_values: Mapped[str] = mapped_column(Text, default="{}")
    signature_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    steps: Mapped[list["JobLogStep"]] = relationship(back_populates="job_log")
    assembly_ids: Mapped[list["AssemblyID"]] = relationship(back_populates="job_log", cascade="all, delete-orphan")
    workshop: Mapped["Workshop | None"] = relationship(foreign_keys=[workshop_id], lazy="joined")


class JobLogStep(Base):
    __tablename__ = "job_log_steps"

    id: Mapped[int] = mapped_column(primary_key=True)
    job_log_id: Mapped[int] = mapped_column(ForeignKey("job_logs.id", ondelete="CASCADE"), nullable=False)
    process_step_id: Mapped[int] = mapped_column(ForeignKey("process_steps.id"), nullable=False)
    result: Mapped[str] = mapped_column(String(20), nullable=False)
    remark: Mapped[str | None] = mapped_column(Text, nullable=True)
    photos: Mapped[str] = mapped_column(Text, default="[]")
    signed_by: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    signed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    job_log: Mapped[JobLog] = relationship(back_populates="steps")
    welding_inspection: Mapped["WeldingInspection | None"] = relationship(back_populates="job_log_step", uselist=False)


class AssemblyID(Base):
    __tablename__ = "assembly_ids"

    id: Mapped[int] = mapped_column(primary_key=True)
    job_log_id: Mapped[int] = mapped_column(ForeignKey("job_logs.id", ondelete="CASCADE"), nullable=False)
    assembly_id: Mapped[str] = mapped_column(String(100), nullable=False)
    component_name: Mapped[str | None] = mapped_column(String(200), nullable=True)
    note: Mapped[str | None] = mapped_column(Text, nullable=True)

    job_log: Mapped[JobLog] = relationship(back_populates="assembly_ids")


class WeldingInspection(Base):
    __tablename__ = "welding_inspections"

    id: Mapped[int] = mapped_column(primary_key=True)
    job_log_step_id: Mapped[int] = mapped_column(ForeignKey("job_log_steps.id", ondelete="CASCADE"), unique=True, nullable=False)
    welder_code: Mapped[str | None] = mapped_column(String(40), nullable=True)
    wps_no: Mapped[str | None] = mapped_column(String(60), nullable=True)
    electrode_spec: Mapped[str | None] = mapped_column(String(120), nullable=True)
    current_amp: Mapped[float | None] = mapped_column(Numeric(6, 1), nullable=True)
    voltage_v: Mapped[float | None] = mapped_column(Numeric(5, 1), nullable=True)
    weld_length_mm: Mapped[float | None] = mapped_column(Numeric(8, 1), nullable=True)
    heat_input: Mapped[float | None] = mapped_column(Numeric(8, 2), nullable=True)
    pre_heat_temp: Mapped[float | None] = mapped_column(Numeric(5, 1), nullable=True)
    post_heat_temp: Mapped[float | None] = mapped_column(Numeric(5, 1), nullable=True)
    inspection_extra: Mapped[str] = mapped_column(Text, default="{}")
    inspector_id: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    inspected_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    job_log_step: Mapped[JobLogStep] = relationship(back_populates="welding_inspection")


class Attachment(Base):
    __tablename__ = "attachments"

    id: Mapped[int] = mapped_column(primary_key=True)
    owner_type: Mapped[str] = mapped_column(String(40), nullable=False)
    owner_id: Mapped[int] = mapped_column(nullable=False)
    filename: Mapped[str] = mapped_column(String(200), nullable=False)
    stored_path: Mapped[str] = mapped_column(String(500), nullable=False)
    mime: Mapped[str | None] = mapped_column(String(80), nullable=True)
    size_bytes: Mapped[int | None] = mapped_column(nullable=True)
    uploaded_by: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    uploaded_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
