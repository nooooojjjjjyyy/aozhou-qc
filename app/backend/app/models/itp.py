from sqlalchemy import String, DateTime, ForeignKey, Integer, Text
from sqlalchemy.dialects.postgresql import ARRAY, JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.sql import func
from datetime import datetime
from app.models import Base


class ITP(Base):
    __tablename__ = "itps"

    id: Mapped[int] = mapped_column(primary_key=True)
    qa_qc_no: Mapped[str] = mapped_column(String(40), unique=True, nullable=False)
    project_name: Mapped[str] = mapped_column(String(200), nullable=False)
    inspector_id: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False)
    status: Mapped[str] = mapped_column(String(20), default="draft")
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_by: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    items: Mapped[list["ITPItem"]] = relationship(back_populates="itp")


class ITPItem(Base):
    __tablename__ = "itp_items"

    id: Mapped[int] = mapped_column(primary_key=True)
    itp_id: Mapped[int] = mapped_column(ForeignKey("itps.id", ondelete="CASCADE"), nullable=False)
    component_id: Mapped[int] = mapped_column(ForeignKey("components.id"), nullable=False)
    process_route_id: Mapped[int] = mapped_column(ForeignKey("process_routes.id"), nullable=False)
    selected_step_ids: Mapped[str] = mapped_column(Text, nullable=False)  # JSON array stored as text for SQLite compat
    qty: Mapped[int] = mapped_column(Integer, default=1)

    itp: Mapped[ITP] = relationship(back_populates="items")
