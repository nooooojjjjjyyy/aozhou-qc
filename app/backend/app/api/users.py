from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.database import get_db
from app.models.user import User
from app.schemas.user import UserOut, UserCreate, UserUpdate
from app.security import hash_password
from app.deps import current_user

router = APIRouter(prefix="/users", tags=["users"])

@router.get("", response_model=list[UserOut])
async def list_users(db: AsyncSession = Depends(get_db), _: User = Depends(current_user)):
    result = await db.execute(select(User).where(User.is_active == True))
    return result.scalars().all()

@router.post("", response_model=UserOut)
async def create_user(body: UserCreate, db: AsyncSession = Depends(get_db), _: User = Depends(current_user)):
    existing = await db.execute(select(User).where(User.username == body.username))
    if existing.scalar_one_or_none():
        raise HTTPException(400, "Username exists")
    user = User(username=body.username, email=body.email, password_hash=hash_password(body.password),
                display_name=body.display_name, role=body.role, locale=body.locale)
    db.add(user); await db.commit(); await db.refresh(user)
    return user

@router.patch("/{user_id}", response_model=UserOut)
async def update_user(user_id: int, body: UserUpdate, db: AsyncSession = Depends(get_db), _: User = Depends(current_user)):
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()
    if not user: raise HTTPException(404, "Not found")
    if body.display_name is not None: user.display_name = body.display_name
    if body.email is not None: user.email = body.email
    if body.locale is not None: user.locale = body.locale
    if body.password: user.password_hash = hash_password(body.password)
    await db.commit(); await db.refresh(user)
    return user
