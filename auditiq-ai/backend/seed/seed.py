import datetime as dt
from app.core.database import Base, engine, SessionLocal
from app.core.security import hash_password
from app.models import User, Role, Audit

Base.metadata.create_all(engine)
db = SessionLocal()
if not db.query(User).first():
    for name, email, role in [("Admin", "admin@auditiq.demo", Role.admin),
                              ("Asha Auditor", "auditor@auditiq.demo", Role.auditor),
                              ("Ravi Auditee", "auditee@auditiq.demo", Role.auditee),
                              ("Head Auditor", "head@auditiq.demo", Role.head)]:
        db.add(User(name=name, email=email, role=role, password_hash=hash_password("Demo@123")))
    db.add(Audit(title="Product Audit - Line 1 (SAMPLE)", department="Assembly",
                 scheduled_date=dt.datetime.utcnow() + dt.timedelta(days=7)))
    db.commit()
print("Seeded demo users (password: Demo@123).")
