from pydantic import BaseModel, ConfigDict
from typing import Union
from datetime import datetime


class PostBase(BaseModel):
    model_config= ConfigDict(from_attributes=True)
    content: str
    title: str
    created_at: Union[None, datetime] = None
    published: Union[None, bool] = False


class CreatePost(PostBase):
    model_config= ConfigDict(from_attributes=True)


class Post(PostBase):
    id: int
    model_config= ConfigDict(from_attributes=True)
