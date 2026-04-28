from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_current_user
from app.core.exceptions import ForbiddenException, NotFoundException
from app.database import get_db
from app.models.user import User
from app.schemas.item import ItemCreate, ItemResponse, ItemUpdate
from app.schemas.common import PaginatedResponse
from app.services.item_service import ItemService

router = APIRouter(prefix="/items", tags=["items"])


@router.get("/", response_model=PaginatedResponse[ItemResponse])
async def list_items(
    page: int = Query(1, ge=1, description="页码"),
    page_size: int = Query(20, ge=1, le=100, description="每页条数"),
    sort_by: str = Query("created_at", description="排序字段"),
    sort_order: str = Query("desc", pattern="^(asc|desc)$", description="排序方向"),
    db: AsyncSession = Depends(get_db),
):
    """分页查询 Items（公开接口）"""
    service = ItemService(db)
    return await service.get_paginated(page=page, page_size=page_size, sort_by=sort_by, sort_order=sort_order)


@router.get("/{item_id}", response_model=ItemResponse)
async def get_item(item_id: int, db: AsyncSession = Depends(get_db)):
    """获取单个 Item（公开接口）"""
    service = ItemService(db)
    item = await service.get_by_id(item_id)
    if not item:
        raise NotFoundException("Item 不存在")
    return item


@router.post("/", response_model=ItemResponse, status_code=201)
async def create_item(
    data: ItemCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """创建 Item（需登录）"""
    service = ItemService(db)
    return await service.create(data, owner_id=current_user.id)


@router.put("/{item_id}", response_model=ItemResponse)
async def update_item(
    item_id: int,
    data: ItemUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """更新 Item（仅管理员或创建者可操作）"""
    service = ItemService(db)
    item = await service.get_by_id(item_id)
    if not item:
        raise NotFoundException("Item 不存在")
    if current_user.role != "admin" and item.owner_id != current_user.id:
        raise ForbiddenException("无权修改此 Item")
    return await service.update(item_id, data)


@router.delete("/{item_id}", status_code=204)
async def delete_item(
    item_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """删除 Item（仅管理员或创建者可操作）"""
    service = ItemService(db)
    item = await service.get_by_id(item_id)
    if not item:
        raise NotFoundException("Item 不存在")
    if current_user.role != "admin" and item.owner_id != current_user.id:
        raise ForbiddenException("无权删除此 Item")
    deleted = await service.delete(item_id)
    if not deleted:
        raise NotFoundException("Item 不存在")
