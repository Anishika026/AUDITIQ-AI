# AUDITIQ AI

## Backend (Phase 2-3 scaffold)
    cd backend && python -m venv .venv && source .venv/bin/activate
    pip install fastapi "uvicorn[standard]" sqlalchemy pydantic-settings "python-jose[cryptography]" "passlib[bcrypt]" python-multipart
    cp .env.example .env
    python -m seed.seed
    uvicorn app.main:app --reload
Docs: http://localhost:8000/docs
Demo logins (demo only): admin/auditor/auditee/head @auditiq.demo, password Demo@123

Heavy AI deps (easyocr, sentence-transformers, chromadb, langgraph) are in requirements.txt and get installed when their phases begin.

## Layout
backend/app: api, core, models, schemas, services, agents, rag, mcp_server, ml, ocr, workflows
frontend/src: pages, components, api, context, hooks

## Frontend (Phase 1 shell)
    cd frontend && npm install && npm run dev
Open http://localhost:5173 (backend must be running on port 8000; Vite proxies /api).
Sidebar items are filtered by role. Only Overview is wired so far; other pages are placeholders.
