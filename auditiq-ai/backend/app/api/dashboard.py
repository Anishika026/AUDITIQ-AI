import datetime as dt
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import current_user
from app.models import Audit, User

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])

@router.get("/stats")
def stats(db: Session = Depends(get_db), user: User = Depends(current_user)):
    now = dt.datetime.utcnow()
    q = db.query(Audit)
    return {
        "total": q.count(),
        "completed": q.filter(Audit.status == "Completed").count(),
        "pending": q.filter(Audit.status.in_(["Planned", "Approved", "In Progress"])).count(),
        "overdue": q.filter(Audit.status != "Completed", Audit.scheduled_date < now).count(),
    }
