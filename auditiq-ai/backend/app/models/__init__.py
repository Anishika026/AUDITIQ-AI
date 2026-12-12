import enum, datetime as dt
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Enum, Float
from sqlalchemy.orm import relationship
from app.core.database import Base

class Role(str, enum.Enum):
    admin = "admin"; auditor = "auditor"; auditee = "auditee"; head = "auditing_head"

class NCStatus(str, enum.Enum):
    open = "Open"; in_progress = "In Progress"; submitted = "Submitted"; verified = "Verified"; closed = "Closed"

class Severity(str, enum.Enum):
    minor = "Minor"; major = "Major"; critical = "Critical"

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    role = Column(Enum(Role), nullable=False)
    department = Column(String)
    expertise = Column(String)

class Audit(Base):
    __tablename__ = "audits"
    id = Column(Integer, primary_key=True)
    title = Column(String, nullable=False)
    audit_type = Column(String, default="Product")
    department = Column(String)
    scheduled_date = Column(DateTime)
    status = Column(String, default="Planned")
    auditor_id = Column(Integer, ForeignKey("users.id"))
    checklist_items = relationship("ChecklistItem", back_populates="audit")

class ChecklistItem(Base):
    __tablename__ = "checklist_items"
    id = Column(Integer, primary_key=True)
    audit_id = Column(Integer, ForeignKey("audits.id"))
    requirement = Column(Text, nullable=False)
    result = Column(String)
    observation = Column(Text)
    audit = relationship("Audit", back_populates="checklist_items")

class NonConformance(Base):
    __tablename__ = "non_conformances"
    id = Column(Integer, primary_key=True)
    audit_id = Column(Integer, ForeignKey("audits.id"))
    checklist_item_id = Column(Integer, ForeignKey("checklist_items.id"))
    description = Column(Text, nullable=False)
    severity = Column(Enum(Severity), default=Severity.minor)
    status = Column(Enum(NCStatus), default=NCStatus.open)
    assignee_id = Column(Integer, ForeignKey("users.id"))
    due_date = Column(DateTime)
    corrective_action = Column(Text)
    ai_summary = Column(Text)
    ai_confidence = Column(Float)
    created_at = Column(DateTime, default=dt.datetime.utcnow)

class AuditLog(Base):
    __tablename__ = "audit_logs"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    action = Column(String, nullable=False)
    entity = Column(String)
    entity_id = Column(Integer)
    timestamp = Column(DateTime, default=dt.datetime.utcnow)

class Approval(Base):
    __tablename__ = "approvals"
    id = Column(Integer, primary_key=True)
    entity = Column(String)
    entity_id = Column(Integer)
    decision = Column(String)
    comment = Column(Text)
    decided_by = Column(Integer, ForeignKey("users.id"))
    decided_at = Column(DateTime, default=dt.datetime.utcnow)
