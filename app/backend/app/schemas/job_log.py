from pydantic import BaseModel
from datetime import datetime, date


class ITPItemOut(BaseModel):
    id: int
    component_id: int
    process_route_id: int
    selected_step_ids: str
    qty: int
    model_config = {"from_attributes": True}


class ITPOut(BaseModel):
    id: int
    qa_qc_no: str
    project_name: str
    inspector_id: int
    status: str
    description: str | None = None
    created_by: int
    created_at: datetime
    updated_at: datetime
    items: list[ITPItemOut] = []
    model_config = {"from_attributes": True}


class ITPCreate(BaseModel):
    project_name: str
    inspector_id: int
    description: str | None = None


class ITPItemCreate(BaseModel):
    component_id: int
    process_route_id: int
    selected_step_ids: list[int]
    qty: int = 1


class ITPUpdate(BaseModel):
    project_name: str | None = None
    inspector_id: int | None = None
    description: str | None = None


class AssemblyIDOut(BaseModel):
    id: int
    assembly_id: str
    component_name: str | None = None
    note: str | None = None
    model_config = {"from_attributes": True}


class AssemblyIDCreate(BaseModel):
    assembly_id: str
    component_name: str | None = None
    note: str | None = None


class WeldingInspectionOut(BaseModel):
    id: int
    job_log_step_id: int
    welder_code: str | None = None
    wps_no: str | None = None
    electrode_spec: str | None = None
    current_amp: float | None = None
    voltage_v: float | None = None
    weld_length_mm: float | None = None
    heat_input: float | None = None
    pre_heat_temp: float | None = None
    post_heat_temp: float | None = None
    inspector_id: int | None = None
    inspected_at: datetime | None = None
    model_config = {"from_attributes": True}


class WeldingInspectionCreate(BaseModel):
    welder_code: str | None = None
    wps_no: str | None = None
    electrode_spec: str | None = None
    current_amp: float | None = None
    voltage_v: float | None = None
    weld_length_mm: float | None = None
    heat_input: float | None = None
    pre_heat_temp: float | None = None
    post_heat_temp: float | None = None


class JobLogStepOut(BaseModel):
    id: int
    process_step_id: int
    result: str
    remark: str | None = None
    photos: str = "[]"
    signed_by: int | None = None
    signed_at: datetime | None = None
    welding_inspection: WeldingInspectionOut | None = None
    model_config = {"from_attributes": True}


class JobLogStepCreate(BaseModel):
    process_step_id: int
    result: str
    remark: str | None = None
    photos: list[str] = []


class SignStepRequest(BaseModel):
    result: str
    remark: str | None = None
    photos: list[str] = []


class JobLogOut(BaseModel):
    id: int
    itp_id: int
    itp_item_id: int
    log_date: date
    inspector_id: int
    workshop_id: int | None = None
    part_number: str | None = None
    traceability_number: str | None = None
    overall_result: str
    inspection_desc: str | None = None
    inspection_desc_en: str | None = None
    recommendation: str | None = None
    recommendation_en: str | None = None
    remark: str | None = None
    approval_status: str
    rectification_result: str | None = None
    is_welding_inspection: bool = False
    nl_review_required: bool = False
    qc_values: str = "{}"
    signature_url: str | None = None
    created_at: datetime
    updated_at: datetime
    steps: list[JobLogStepOut] = []
    assembly_ids: list[AssemblyIDOut] = []
    model_config = {"from_attributes": True}


class JobLogCreate(BaseModel):
    itp_id: int
    itp_item_id: int
    log_date: str
    inspector_id: int
    workshop_id: int | None = None
    part_number: str | None = None
    traceability_number: str | None = None
    inspection_desc: str | None = None
    inspection_desc_en: str | None = None
    recommendation: str | None = None
    recommendation_en: str | None = None
    approval_status: str = "pending"
    rectification_result: str | None = None
    is_welding_inspection: bool = False
    nl_review_required: bool = False
    qc_values: str = "{}"
    steps: list[JobLogStepCreate] = []
    assembly_ids: list[AssemblyIDCreate] = []


class JobLogUpdate(BaseModel):
    workshop_id: int | None = None
    part_number: str | None = None
    traceability_number: str | None = None
    inspection_desc: str | None = None
    inspection_desc_en: str | None = None
    recommendation: str | None = None
    recommendation_en: str | None = None
    overall_result: str | None = None
    remark: str | None = None
    approval_status: str | None = None
    rectification_result: str | None = None
    is_welding_inspection: bool | None = None
    nl_review_required: bool | None = None
    qc_values: str | None = None


class PunchListItem(BaseModel):
    step_id: int
    job_log_id: int
    itp_id: int
    qa_qc_no: str
    process_step_code: str
    process_step_name: str
    result: str
    remark: str | None = None
    log_date: str
    inspector_name: str
