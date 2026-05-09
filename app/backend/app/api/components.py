from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from app.database import get_db
from app.models.component import ProductLine, Component
from app.models.process_route import ProcessRoute, ProcessStep
from app.schemas.component import (
    ProductLineOut, ComponentOut, ComponentCreate, ComponentUpdate,
    ProcessRouteOut, ProcessRouteCreate, ProcessRouteUpdate, ProcessStepCreate,
)
from app.deps import current_user
from app.models.user import User

router = APIRouter(tags=["master-data"])

# Product Lines
@router.get("/product-lines", response_model=list[ProductLineOut])
async def list_product_lines(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(ProductLine))
    return result.scalars().all()

# Components
@router.get("/components", response_model=list[ComponentOut])
async def list_components(
    product_line_id: int | None = Query(None), db: AsyncSession = Depends(get_db)
):
    q = select(Component).options(selectinload(Component.product_line))
    if product_line_id:
        q = q.where(Component.product_line_id == product_line_id)
    result = await db.execute(q)
    return result.scalars().all()

@router.post("/components", response_model=ComponentOut)
async def create_component(body: ComponentCreate, db: AsyncSession = Depends(get_db), _=Depends(current_user)):
    comp = Component(**body.model_dump(), is_active=True)
    db.add(comp); await db.commit(); await db.refresh(comp)
    return comp

@router.patch("/components/{comp_id}", response_model=ComponentOut)
async def update_component(comp_id: int, body: ComponentUpdate, db: AsyncSession = Depends(get_db), _=Depends(current_user)):
    result = await db.execute(select(Component).where(Component.id == comp_id))
    comp = result.scalar_one_or_none()
    if not comp: raise HTTPException(404, "Not found")
    if body.name_zh is not None: comp.name_zh = body.name_zh
    if body.name_en is not None: comp.name_en = body.name_en
    if body.is_active is not None: comp.is_active = body.is_active
    await db.commit(); await db.refresh(comp)
    return comp

# Process Routes
@router.get("/process-routes", response_model=list[ProcessRouteOut])
async def list_routes(component_id: int | None = Query(None), db: AsyncSession = Depends(get_db)):
    q = select(ProcessRoute).options(selectinload(ProcessRoute.steps))
    if component_id:
        q = q.where(ProcessRoute.component_id == component_id)
    result = await db.execute(q)
    return result.scalars().all()

@router.get("/process-routes/{route_id}", response_model=ProcessRouteOut)
async def get_route(route_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(ProcessRoute).options(selectinload(ProcessRoute.steps)).where(ProcessRoute.id == route_id)
    )
    route = result.scalar_one_or_none()
    if not route: raise HTTPException(404, "Not found")
    return route

@router.post("/process-routes", response_model=ProcessRouteOut, status_code=201)
async def create_route(body: ProcessRouteCreate, db: AsyncSession = Depends(get_db), _=Depends(current_user)):
    route = ProcessRoute(component_id=body.component_id, version=body.version)
    db.add(route); await db.flush()
    for s in body.steps:
        db.add(ProcessStep(process_route_id=route.id, **s.model_dump()))
    await db.commit()
    result = await db.execute(
        select(ProcessRoute).options(selectinload(ProcessRoute.steps)).where(ProcessRoute.id == route.id)
    )
    return result.scalar_one()

@router.patch("/process-routes/{route_id}", response_model=ProcessRouteOut)
async def update_route(route_id: int, body: ProcessRouteUpdate, db: AsyncSession = Depends(get_db), _=Depends(current_user)):
    result = await db.execute(select(ProcessRoute).where(ProcessRoute.id == route_id))
    route = result.scalar_one_or_none()
    if not route: raise HTTPException(404, "Not found")
    if body.is_active is not None: route.is_active = body.is_active
    if body.steps is not None:
        await db.execute(__import__("sqlalchemy").delete(ProcessStep).where(ProcessStep.process_route_id == route_id))
        for s in body.steps:
            db.add(ProcessStep(process_route_id=route_id, **s.model_dump()))
    await db.commit()
    result = await db.execute(
        select(ProcessRoute).options(selectinload(ProcessRoute.steps)).where(ProcessRoute.id == route_id)
    )
    return result.scalar_one()
