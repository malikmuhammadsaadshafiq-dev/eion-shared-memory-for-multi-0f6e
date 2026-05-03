import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, Integer, ForeignKey, Text, UniqueConstraint
from sqlalchemy.orm import DeclarativeBase, relationship


class Base(DeclarativeBase):
    pass


def _uuid() -> str:
    return str(uuid.uuid4())


class Namespace(Base):
    __tablename__ = "namespaces"
    id = Column(String, primary_key=True, default=_uuid)
    name = Column(String, unique=True, nullable=False, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    owner_token = Column(String, nullable=False)
    agents = relationship("Agent", back_populates="namespace", cascade="all, delete-orphan")
    memory_entries = relationship("MemoryEntry", back_populates="namespace", cascade="all, delete-orphan")
    events = relationship("Event", back_populates="namespace", cascade="all, delete-orphan")


class Agent(Base):
    __tablename__ = "agents"
    __table_args__ = (UniqueConstraint("namespace_id", "name", name="uq_agent_ns_name"),)
    id = Column(String, primary_key=True, default=_uuid)
    namespace_id = Column(String, ForeignKey("namespaces.id"), nullable=False)
    name = Column(String, nullable=False)
    last_seen = Column(DateTime, default=datetime.utcnow)
    namespace = relationship("Namespace", back_populates="agents")


class MemoryEntry(Base):
    __tablename__ = "memory_entries"
    __table_args__ = (UniqueConstraint("namespace_id", "key", name="uq_mem_ns_key"),)
    id = Column(String, primary_key=True, default=_uuid)
    namespace_id = Column(String, ForeignKey("namespaces.id"), nullable=False)
    key = Column(String, nullable=False, index=True)
    value_json = Column(Text, nullable=False)
    owner_agent_id = Column(String, ForeignKey("agents.id"), nullable=True)
    version = Column(Integer, default=1, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow)
    namespace = relationship("Namespace", back_populates="memory_entries")


class Event(Base):
    __tablename__ = "events"
    id = Column(String, primary_key=True, default=_uuid)
    namespace_id = Column(String, ForeignKey("namespaces.id"), nullable=False)
    agent_id = Column(String, ForeignKey("agents.id"), nullable=True)
    type = Column(String, nullable=False)
    payload_json = Column(Text, nullable=False, default="{}")
    created_at = Column(DateTime, default=datetime.utcnow)
    namespace = relationship("Namespace", back_populates="events")
