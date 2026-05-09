from pydantic import BaseModel
from datetime import datetime

class UserBase(BaseModel):
    username: str
    email: str | None = None
    display_name: str
    role: str = "admin"
    locale: str = "zh-CN"

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    display_name: str | None = None
    email: str | None = None
    locale: str | None = None
    password: str | None = None

class UserOut(UserBase):
    id: int
    is_active: bool
    created_at: datetime

    model_config = {"from_attributes": True}

class LoginRequest(BaseModel):
    username: str
    password: str

class TokenResponse(BaseModel):
    token: str
    user: UserOut
