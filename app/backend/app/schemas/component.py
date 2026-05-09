from pydantic import BaseModel
from datetime import datetime

class ProductLineOut(BaseModel):
    id: int
    code: str
    name_zh: str
    name_en: str
    model_config = {"from_attributes": True}

class ComponentOut(BaseModel):
    id: int
    product_line_id: int
    code: str
    name_zh: str
    name_en: str
    is_active: bool
    product_line: ProductLineOut | None = None
    model_config = {"from_attributes": True}

class ComponentCreate(BaseModel):
    product_line_id: int
    code: str
    name_zh: str
    name_en: str

class ComponentUpdate(BaseModel):
    name_zh: str | None = None
    name_en: str | None = None
    is_active: bool | None = None

class ProcessStepOut(BaseModel):
    id: int
    seq: int
    code: str
    name_zh: str
    name_en: str
    category: str
    is_welding: bool
    is_required: bool
    model_config = {"from_attributes": True}

class ProcessStepCreate(BaseModel):
    seq: int
    code: str
    name_zh: str
    name_en: str
    category: str = "finishing"
    is_welding: bool = False
    is_required: bool = True

class ProcessRouteOut(BaseModel):
    id: int
    component_id: int
    version: str
    is_active: bool
    created_at: datetime
    steps: list[ProcessStepOut] = []
    model_config = {"from_attributes": True}

class ProcessRouteCreate(BaseModel):
    component_id: int
    version: str = "v1"
    steps: list[ProcessStepCreate] = []

class ProcessRouteUpdate(BaseModel):
    is_active: bool | None = None
    steps: list[ProcessStepCreate] | None = None
