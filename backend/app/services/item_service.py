import math

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.item import Item
from app.schemas.item import ItemCreate, ItemUpdate

# 排序字段白名单，防止 sort_by 注入
SORTABLE_FIELDS = {"id", "title", "owner_id", "created_at", "updated_at"}


class ItemService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_all(self) -> list[Item]:
        result = await self.db.execute(select(Item).order_by(Item.created_at.desc()))
        return list(result.scalars().all())

    async def get_paginated(
        self, page: int = 1, page_size: int = 20, sort_by: str = "created_at", sort_order: str = "desc"
    ) -> dict:
        # 总数
        count_result = await self.db.execute(select(func.count(Item.id)))
        total = count_result.scalar() or 0

        # 排序（白名单校验）
        if sort_by not in SORTABLE_FIELDS:
            sort_by = "created_at"
        sort_col = getattr(Item, sort_by, Item.created_at)
        if sort_order == "asc":
            sort_col = sort_col.asc()
        else:
            sort_col = sort_col.desc()

        # 分页
        offset = (page - 1) * page_size
        result = await self.db.execute(select(Item).order_by(sort_col).offset(offset).limit(page_size))
        items = list(result.scalars().all())

        return {
            "items": items,
            "total": total,
            "page": page,
            "page_size": page_size,
            "total_pages": math.ceil(total / page_size) if total > 0 else 0,
        }

    async def get_by_id(self, item_id: int) -> Item | None:
        return await self.db.get(Item, item_id)

    async def create(self, data: ItemCreate, owner_id: int | None = None) -> Item:
        item = Item(title=data.title, description=data.description, owner_id=owner_id)
        self.db.add(item)
        await self.db.commit()
        await self.db.refresh(item)
        return item

    async def update(self, item_id: int, data: ItemUpdate) -> Item | None:
        item = await self.get_by_id(item_id)
        if not item:
            return None
        if data.title is not None:
            item.title = data.title
        if data.description is not None:
            item.description = data.description
        await self.db.commit()
        await self.db.refresh(item)
        return item

    async def delete(self, item_id: int) -> bool:
        item = await self.get_by_id(item_id)
        if not item:
            return False
        await self.db.delete(item)
        await self.db.commit()
        return True
