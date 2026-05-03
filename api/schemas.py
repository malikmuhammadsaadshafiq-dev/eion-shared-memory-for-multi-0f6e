from datetime import datetime
from typing import Any, Optional
from pydantic import BaseModel, field_validator


class NamespaceCreate(BaseModel):
    name: str


class NamespaceOut(BaseModel):
    id: str
    name: str
    created_at: datetime
    owner_token: str
    model_config = {"from_attributes": True}


class AgentRegister(BaseModel):
    name: str


class AgentOut(BaseModel):
    id: str
    name: str
    last_seen: datetime
    model_config = {"from_attributes": True}


class MemoryWrite(BaseModel):
    key: str
    value: Any
    agent_id: Optional[str] = None
    expected_version: Optional[int] = None


class MemoryOut(BaseModel):
    id: str
    key: str
    value: Any
    owner_agent_id: Optional[str]
    version: int
    updated_at: datetime
    model_config = {"from_attributes": True}


class EventOut(BaseModel):
    id: str
    agent_id: Optional[str]
    type: str
    payload: Any
    created_at: datetime
    model_config = {"from_attributes": True}
