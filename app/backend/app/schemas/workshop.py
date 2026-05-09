from pydantic import BaseModel


class WorkshopOut(BaseModel):
    id: int
    code: int
    name: str
    description: str | None = None
    model_config = {"from_attributes": True}


class WorkshopCreate(BaseModel):
    code: int
    name: str
    description: str | None = None


class WorkshopUpdate(BaseModel):
    name: str | None = None
    description: str | None = None
