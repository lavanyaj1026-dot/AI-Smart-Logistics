import datetime
import uuid
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db, RoadBlockage
from app.schemas.logistics import BlockageCreate, BlockageResponse

router = APIRouter(prefix="/blockages", tags=["Road Blockage Reports"])

@router.get("", response_model=List[BlockageResponse])
def get_active_blockages(db: Session = Depends(get_db)):
    now = datetime.datetime.utcnow()
    blockages = db.query(RoadBlockage).filter(RoadBlockage.expires_at > now).all()

    res = []
    for b in blockages:
        remaining_mins = max(0, int((b.expires_at - now).total_seconds() / 60))
        res.append(BlockageResponse(
            id=b.id,
            blockage_type=b.blockage_type,
            location_name=b.location_name,
            lat=b.lat,
            lng=b.lng,
            corridor_id=b.corridor_id,
            upvotes=b.upvotes,
            description=b.description,
            severity=b.severity,
            created_at=b.created_at.strftime("%Y-%m-%d %H:%M:%S"),
            expires_at=b.expires_at.strftime("%Y-%m-%d %H:%M:%S"),
            ttl_remaining_mins=remaining_mins,
            verified=b.verified
        ))
    return res

@router.post("", response_model=BlockageResponse)
def report_new_blockage(report: BlockageCreate, db: Session = Depends(get_db)):
    now = datetime.datetime.utcnow()
    expires = now + datetime.timedelta(hours=report.ttl_hours)
    blockage_id = f"blk-{uuid.uuid4().hex[:6]}"

    db_obj = RoadBlockage(
        id=blockage_id,
        blockage_type=report.blockage_type,
        location_name=report.location_name,
        lat=report.lat,
        lng=report.lng,
        corridor_id=report.corridor_id,
        description=report.description,
        severity=report.severity,
        upvotes=1,
        created_at=now,
        expires_at=expires,
        verified=True
    )
    db.add(db_obj)
    db.commit()

    return BlockageResponse(
        id=db_obj.id,
        blockage_type=db_obj.blockage_type,
        location_name=db_obj.location_name,
        lat=db_obj.lat,
        lng=db_obj.lng,
        corridor_id=db_obj.corridor_id,
        upvotes=db_obj.upvotes,
        description=db_obj.description,
        severity=db_obj.severity,
        created_at=now.strftime("%Y-%m-%d %H:%M:%S"),
        expires_at=expires.strftime("%Y-%m-%d %H:%M:%S"),
        ttl_remaining_mins=report.ttl_hours * 60,
        verified=True
    )

@router.post("/{blockage_id}/upvote")
def upvote_blockage(blockage_id: str, db: Session = Depends(get_db)):
    b = db.query(RoadBlockage).filter(RoadBlockage.id == blockage_id).first()
    if not b:
        raise HTTPException(status_code=404, detail="Blockage not found")
    b.upvotes += 1
    db.commit()
    return {"status": "success", "upvotes": b.upvotes}
