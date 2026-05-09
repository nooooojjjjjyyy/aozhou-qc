"""Seed basic data: product lines, components, process routes, steps, admin user."""
import asyncio
from sqlalchemy import select
from app.database import AsyncSessionLocal, engine
from app.models import Base, User
from app.models.component import ProductLine, Component
from app.models.process_route import ProcessRoute, ProcessStep
from app.security import hash_password

STRUCTURAL_COMPONENTS = [
    ("CANOPY", "顶梁", "Canopy"),
    ("BASE", "底座", "Base"),
    ("CAVING_SHIELD", "掩护梁", "Caving Shield"),
    ("LINKAGE", "连接杆", "Linkage"),
    ("CANOPY_SIDE_SHIELD", "顶梁侧护板", "Canopy Side Shield"),
    ("CAVING_SIDE_SHIELD", "掩护梁侧护板", "Caving Side Shield"),
    ("FLIPPER", "支架护帮", "PRS Flipper"),
    ("RELAY_BAR", "推移杆", "Relay Bar"),
]

CYLINDER_COMPONENTS = [
    ("LEG_CYL", "液压支架立柱", "Leg Cylinder"),
    ("COMP_CYL", "平衡油缸", "Compensation Cylinder"),
    ("BASE_LIFT_CYL", "抬底油缸", "Base Lift Cylinder"),
    ("ADVANCE_CYL", "推进油缸", "Advance Cylinder"),
    ("PRIMARY_FLIPPER_CYL", "一级护帮油缸", "Primary Flipper Cylinder"),
    ("SECONDARY_FLIPPER_CYL", "二级护帮油缸", "Secondary Flipper Cylinder"),
    ("SIDE_SHIELD_CYL", "侧护板油缸", "Side Shield Cylinder"),
    ("ANTI_TOPPLE_CYL", "防倒油缸", "Anti Topple Cylinder"),
]

# Simplified process routes — one route per component, key steps only
STRUCTURAL_STEPS = [
    ("RM_PLATE", "原材料-板材", "Raw Material - Plate", "raw_material", False),
    ("MP_CUT", "材料处理-下料", "Material Process - Cutting", "raw_material", False),
    ("PA", "焊前组装", "Pre-weld Assembly", "welding", False),
    ("W1", "焊接程序1", "Welding 1", "welding", True),
    ("NDT", "无损检测", "NDT", "inspection", False),
    ("SR", "应力消除", "Stress Relief", "finishing", False),
    ("BL", "喷砂", "Blasting", "finishing", False),
    ("PT", "喷漆", "Painting", "finishing", False),
    ("AS", "组装", "Assembly", "finishing", False),
    ("FAT", "出厂验收", "FAT", "inspection", False),
]

CYLINDER_STEPS = [
    ("B", "原材料-外缸", "Raw Material - Barrel", "raw_material", False),
    ("MP_B", "材料处理-外缸", "Material Process - Barrel", "raw_material", False),
    ("WB", "焊接外缸", "Welding Barrel", "welding", True),
    ("NDT", "无损检测", "NDT", "inspection", False),
    ("FM", "最终加工", "Final Machining", "finishing", False),
    ("AS", "组装", "Assembly", "finishing", False),
    ("FT", "功能测试", "Function Test", "inspection", False),
    ("BL", "喷砂", "Blasting", "finishing", False),
    ("PT", "喷漆", "Painting", "finishing", False),
]


async def seed():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as db:
        # Admin user
        existing = await db.execute(select(User).where(User.username == "admin"))
        if not existing.scalar_one_or_none():
            db.add(User(
                username="admin",
                password_hash=hash_password("admin123"),
                display_name="Administrator",
                role="admin",
                locale="zh-CN",
            ))
            await db.flush()

        # Product lines
        existing = await db.execute(select(ProductLine).where(ProductLine.code == "STRUCTURAL"))
        if not existing.scalar_one_or_none():
            structural = ProductLine(code="STRUCTURAL", name_zh="结构件", name_en="Structural")
            cylinder = ProductLine(code="CYLINDER", name_zh="油缸", name_en="Cylinder")
            db.add_all([structural, cylinder])
            await db.flush()

            # Structural components + routes
            for code, zh, en in STRUCTURAL_COMPONENTS:
                comp = Component(product_line_id=structural.id, code=code, name_zh=zh, name_en=en)
                db.add(comp)
                await db.flush()
                route = ProcessRoute(component_id=comp.id, version="v1")
                db.add(route)
                await db.flush()
                for i, (sc, szh, sen, cat, weld) in enumerate(STRUCTURAL_STEPS, 1):
                    db.add(ProcessStep(
                        process_route_id=route.id, seq=i, code=sc,
                        name_zh=szh, name_en=sen, category=cat, is_welding=weld
                    ))

            # Cylinder components + routes
            for code, zh, en in CYLINDER_COMPONENTS:
                comp = Component(product_line_id=cylinder.id, code=code, name_zh=zh, name_en=en)
                db.add(comp)
                await db.flush()
                route = ProcessRoute(component_id=comp.id, version="v1")
                db.add(route)
                await db.flush()
                for i, (sc, szh, sen, cat, weld) in enumerate(CYLINDER_STEPS, 1):
                    db.add(ProcessStep(
                        process_route_id=route.id, seq=i, code=sc,
                        name_zh=szh, name_en=sen, category=cat, is_welding=weld
                    ))

        await db.commit()
        print("Seed complete")


if __name__ == "__main__":
    asyncio.run(seed())
