from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from app.api import auth, users, components, itps, job_logs, workshops


@asynccontextmanager
async def lifespan(app: FastAPI):
    yield

app = FastAPI(title="Aquilla PRS QC", version="0.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_credentials=True,
    allow_methods=["*"], allow_headers=["*"],
)

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    return JSONResponse(status_code=500, content={"error": "INTERNAL", "message": str(exc)})

@app.get("/api/health")
async def health():
    return {"status": "ok"}

app.include_router(auth.router, prefix="/api")
app.include_router(users.router, prefix="/api")
app.include_router(components.router, prefix="/api")
app.include_router(itps.router, prefix="/api")
app.include_router(job_logs.router, prefix="/api")
app.include_router(workshops.router, prefix="/api")
