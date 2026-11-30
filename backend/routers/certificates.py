import random
from datetime import datetime, timezone
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

from lib.db import db
from routers.admin import require_admin

router = APIRouter(prefix="/certificates")

TrainingType = Literal["CORP", "ONL", "OFF"]  # Corporate, Online, Offline (Classroom)
TYPE_NAMES = {"CORP": "Corporate Training", "ONL": "Online Training", "OFF": "Offline (Classroom) Training"}


class CertificateIn(BaseModel):
    student_name: str
    course: str
    training_type: TrainingType
    issue_date: str  # YYYY-MM-DD
    batch: str = ""
    photo_url: str = ""
    certificate_url: str = ""


class StatusUpdate(BaseModel):
    status: Literal["valid", "revoked"]


async def _new_id(training_type: str, year: str) -> str:
    while True:
        cert_id = f"BACT-{training_type}-{year}-{random.randint(100000, 999999)}"
        if not await db.certificates.find_one({"cert_id": cert_id}):
            return cert_id


# ---------- Public: anyone can verify ----------
@router.get("/verify/{cert_id}")
async def verify_certificate(cert_id: str):
    doc = await db.certificates.find_one({"cert_id": cert_id.strip().upper()}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Certificate not found")
    doc["training_type_name"] = TYPE_NAMES.get(doc.get("training_type"), "")
    return doc


# ---------- Admin only ----------
@router.get("/admin/list")
async def list_certificates(_: dict = Depends(require_admin)):
    return await db.certificates.find({}, {"_id": 0}).sort("created_at", -1).to_list(5000)


@router.post("/admin/create")
async def create_certificate(body: CertificateIn, _: dict = Depends(require_admin)):
    year = (body.issue_date or "")[:4] or str(datetime.now(timezone.utc).year)
    doc = {
        **body.model_dump(),
        "cert_id": await _new_id(body.training_type, year),
        "status": "valid",
        "created_at": datetime.now(timezone.utc),
    }
    await db.certificates.insert_one(dict(doc))
    doc.pop("_id", None)
    return doc


@router.patch("/admin/{cert_id}")
async def update_status(cert_id: str, body: StatusUpdate, _: dict = Depends(require_admin)):
    result = await db.certificates.update_one({"cert_id": cert_id.upper()}, {"$set": {"status": body.status}})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Not found")
    return {"ok": True}


@router.delete("/admin/{cert_id}")
async def delete_certificate(cert_id: str, _: dict = Depends(require_admin)):
    result = await db.certificates.delete_one({"cert_id": cert_id.upper()})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Not found")
    return {"ok": True}