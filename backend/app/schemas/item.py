from datetime import datetime

from pydantic import BaseModel, Field


class ItemCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str | None = Field(None, max_length=2000)


class ItemUpdate(BaseModel):
    title: str | None = Field(None, min_length=1, max_length=200)
    description: str | None = Field(None, max_length=2000)


class ItemResponse(BaseModel):
    id: int
    title: str
    description: str | None
    owner_id: int | None
    created_at: datetime
    updated_at: datetime | None

    model_config = {"from_attributes": True}
