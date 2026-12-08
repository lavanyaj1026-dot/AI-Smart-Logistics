import json
import os
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.schemas.logistics import TripRequest, TripOptimizationResponse
from app.ai_engine.scoring import calculate_route_scores
from app.core.database import get_db, AuditLog, RoadBlockage

router = APIRouter(prefix="/routes", tags=["Routes & Optimization"])

# Load corridor dataset
CORRIDOR_FILE = os.path.join(os.path.dirname(__file__), "..", "corridors", "ne_corridors.json")
with open(CORRIDOR_FILE, "r") as f:
    CORRIDOR_DATA = json.load(f)

def match_corridor_key(source: str, dest: str) -> str:
    s = source.lower()
    d = dest.lower()
    if ("guwahati" in s and "imphal" in d) or ("imphal" in s and "guwahati" in d):
        return "guwahati_imphal"
    elif ("guwahati" in s and "shillong" in d) or ("shillong" in s and "guwahati" in d):
        return "guwahati_shillong"
    elif ("guwahati" in s and "agartala" in d) or ("agartala" in s and "guwahati" in d):
        return "guwahati_agartala"
    elif ("silchar" in s and "aizawl" in d) or ("aizawl" in s and "silchar" in d):
        return "silchar_aizawl"
    elif ("guwahati" in s and "itanagar" in d) or ("itanagar" in s and "guwahati" in d):
        return "guwahati_itanagar"
    return "guwahati_imphal" # Default fallback for demo

@router.post("/optimize", response_model=TripOptimizationResponse)
def optimize_trip_route(trip: TripRequest, db: Session = Depends(get_db)):
    corridor_key = match_corridor_key(trip.source, trip.destination)
    cdata = CORRIDOR_DATA["corridors"].get(corridor_key)

    if not cdata:
        raise HTTPException(status_code=404, detail="Corridor not found")

    # Fetch active blockages from DB
    active_blockages = db.query(RoadBlockage).filter(RoadBlockage.verified == True).all()

    candidates, rec_idx = calculate_route_scores(trip, cdata, active_blockages)
    recommended = candidates[rec_idx]

    # Safe travel window advice
    if trip.mock_rainfall_mm > 100:
        safe_window = "Heavy monsoon rain active. Safer window: Depart before 14:00 or take low-land bypass corridor."
    else:
        safe_window = "Optimal weather window: Safe to depart anytime in next 12 hours."

    weather_summary = f"24h Rain: {int(trip.mock_rainfall_mm)}mm | Traffic: {trip.mock_traffic_level.title()} | Slope Index: Moderate"

    # Save to Audit Log
    log_entry = AuditLog(
        origin=trip.source,
        destination=trip.destination,
        cargo_type=trip.cargo_type,
        vehicle_type=trip.vehicle_type,
        selected_route=recommended.name,
        confidence_pct=round(88.5 + (100.0 - recommended.overall_risk_score)*0.1, 1),
        landslide_risk_level=f"{int(recommended.landslide_risk_prob*100)}%",
        flood_risk_level=f"{int(recommended.flood_risk_prob*100)}%",
        eta_hours=recommended.predicted_eta_hrs,
        cost_inr=recommended.predicted_cost_inr,
        manual_override=trip.manual_override_index is not None,
        override_reason="User manually selected alternative route" if trip.manual_override_index is not None else None,
        reasons_json=json.dumps(recommended.xai_reasons),
        feature_contributions_json=json.dumps([fc.model_dump() for fc in recommended.feature_contributions])
    )
    db.add(log_entry)
    db.commit()

    return TripOptimizationResponse(
        corridor_id=corridor_key,
        origin=cdata["origin"],
        destination=cdata["destination"],
        recommended_route_name=recommended.name,
        recommended_route_index=rec_idx,
        confidence_pct=round(88.5 + (100.0 - recommended.overall_risk_score)*0.1, 1),
        safe_travel_window_msg=safe_window,
        weather_summary=weather_summary,
        candidate_routes=candidates,
        landmarks=CORRIDOR_DATA["landmarks"]
    )
