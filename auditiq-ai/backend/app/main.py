from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import Base, engine
from app.api import auth, dashboard

Base.metadata.create_all(engine)
app = FastAPI(title="AUDITIQ AI")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173"],
                   allow_methods=["*"], allow_headers=["*"])
app.include_router(auth.router)
app.include_router(dashboard.router)

@app.get("/api/health")
def health(): return {"status": "ok"}
