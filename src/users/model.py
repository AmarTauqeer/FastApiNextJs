from core.db import Base
from sqlalchemy import Column, Integer, String, TIMESTAMP, Boolean, text, DateTime, func
from datetime import datetime


class User(Base):
    __tablename__ = "users"

    id = Column(Integer,primary_key=True,nullable=False)
    first_name = Column(String(100),nullable=False)
    last_name = Column(String(100),nullable=False)
    email = Column(String(255), unique=True, index=True)
    password = Column(String(100))
    is_active = Column(Boolean, default=False)
    is_verified = Column(Boolean, default=False)
    verified_at = Column(DateTime, default=None, nullable=True)
    registered_at = Column(DateTime, default=None, nullable=True)
    updated_at = Column(DateTime, default=None, nullable=True, onupdate=datetime.now())
    created_at = Column(DateTime,nullable=False, server_default=func.now())
