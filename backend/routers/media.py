import re
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

from lib.db import db
from routers.admin import require_admin

router = APIRouter(prefix="/media")


class BlogIn(BaseModel):
    title: str
    excerpt: str = ""
    content: str = ""
    image: str = ""
    category: str = ""
    published: bool = True


class VideoIn(BaseModel):
    title: str
    youtube_url: str
    description: str = ""
    published: bool = True


def _slugify(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return slug or "post"


async def _unique_slug(title: str) -> str:
    base = _slugify(title)
    slug, n = base, 2
    while await db.blogs.find_one({"slug": slug}):
        slug = f"{base}-{n}"
        n += 1
    return slug


# ---------- Public ----------
@router.get("/blogs")
async def public_blogs():
    return await db.blogs.find({"published": True}, {"_id": 0}).sort("created_at", -1).to_list(500)


@router.get("/blogs/{slug}")
async def public_blog(slug: str):
    doc = await db.blogs.find_one({"slug": slug, "published": True}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Not found")
    return doc


@router.get("/videos")
async def public_videos():
    return await db.videos.find({"published": True}, {"_id": 0}).sort("created_at", -1).to_list(500)


# ---------- Admin: blogs ----------
@router.get("/admin/blogs")
async def admin_blogs(_: dict = Depends(require_admin)):
    return await db.blogs.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)


@router.post("/admin/blogs")
async def create_blog(body: BlogIn, _: dict = Depends(require_admin)):
    now = datetime.now(timezone.utc)
    doc = {**body.model_dump(), "slug": await _unique_slug(body.title), "created_at": now, "updated_at": now}
    await db.blogs.insert_one(dict(doc))
    doc.pop("_id", None)
    return doc


@router.put("/admin/blogs/{slug}")
async def update_blog(slug: str, body: BlogIn, _: dict = Depends(require_admin)):
    result = await db.blogs.update_one(
        {"slug": slug}, {"$set": {**body.model_dump(), "updated_at": datetime.now(timezone.utc)}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Not found")
    return {"ok": True}


@router.delete("/admin/blogs/{slug}")
async def delete_blog(slug: str, _: dict = Depends(require_admin)):
    result = await db.blogs.delete_one({"slug": slug})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Not found")
    return {"ok": True}


# ---------- Admin: videos ----------
@router.get("/admin/videos")
async def admin_videos(_: dict = Depends(require_admin)):
    return await db.videos.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)


@router.post("/admin/videos")
async def create_video(body: VideoIn, _: dict = Depends(require_admin)):
    doc = {
        **body.model_dump(),
        "video_id": f"v{int(datetime.now(timezone.utc).timestamp() * 1000)}",
        "created_at": datetime.now(timezone.utc),
    }
    await db.videos.insert_one(dict(doc))
    doc.pop("_id", None)
    return doc


@router.delete("/admin/videos/{video_id}")
async def delete_video(video_id: str, _: dict = Depends(require_admin)):
    result = await db.videos.delete_one({"video_id": video_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Not found")
    return {"ok": True}