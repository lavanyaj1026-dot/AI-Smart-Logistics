import csv
import io
import json
from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session
from app.core.database import get_db, AuditLog

router = APIRouter(prefix="/audit", tags=["Decision Audit Log"])

@router.get("")
def get_audit_logs(limit: int = 50, db: Session = Depends(get_db)):
    logs = db.query(AuditLog).order_by(AuditLog.timestamp.desc()).limit(limit).all()
    res = []
    for l in logs:
        res.append({
            "id": l.id,
            "timestamp": l.timestamp.strftime("%Y-%m-%d %H:%M:%S") if l.timestamp else "",
            "origin": l.origin,
            "destination": l.destination,
            "cargo_type": l.cargo_type,
            "vehicle_type": l.vehicle_type,
            "selected_route": l.selected_route,
            "confidence_pct": l.confidence_pct,
            "landslide_risk_level": l.landslide_risk_level,
            "flood_risk_level": l.flood_risk_level,
            "eta_hours": l.eta_hours,
            "cost_inr": l.cost_inr,
            "manual_override": l.manual_override,
            "override_reason": l.override_reason,
            "reasons": json.loads(l.reasons_json) if l.reasons_json else [],
            "feature_contributions": json.loads(l.feature_contributions_json) if l.feature_contributions_json else []
        })
    return res

@router.get("/export/csv")
def export_audit_csv(db: Session = Depends(get_db)):
    logs = db.query(AuditLog).order_by(AuditLog.timestamp.desc()).all()
    
    output = io.StringIO()
    writer = csv.writer(output)
    
    # Write header
    writer.writerow([
        "ID", "Timestamp", "Origin", "Destination", "Cargo Type", "Vehicle Type",
        "Selected Route", "Confidence %", "Landslide Risk", "Flood Risk", "ETA (hrs)",
        "Cost (INR)", "Manual Override", "Override Reason"
    ])
    
    for l in logs:
        writer.writerow([
            l.id,
            l.timestamp.strftime("%Y-%m-%d %H:%M:%S") if l.timestamp else "",
            l.origin,
            l.destination,
            l.cargo_type,
            l.vehicle_type,
            l.selected_route,
            l.confidence_pct,
            l.landslide_risk_level,
            l.flood_risk_level,
            l.eta_hours,
            l.cost_inr,
            "YES" if l.manual_override else "NO",
            l.override_reason or ""
        ])
    
    output.seek(0)
    return Response(
        content=output.getvalue(),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=ne_logistics_decision_audit.csv"}
    )
