from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/fleet", tags=["Smart Fleet & Driver Safety"])

class CargoMatchRequest(BaseModel):
    cargo_type: str
    weight_kg: float
    is_perishable: bool = False
    is_hazardous: bool = False

@router.post("/match-vehicle")
def match_vehicle_for_cargo(req: CargoMatchRequest):
    vehicles = [
        {"id": "V-101", "name": "Tata Signa 2823.K (Multi-Axle Heavy)", "capacity_kg": 18000, "height_m": 3.6, "fuel_type": "Diesel", "status": "AVAILABLE", "current_fuel_pct": 92},
        {"id": "V-102", "name": "Eicher Pro 3019 (Cold Chain Reefers)", "capacity_kg": 9500, "height_m": 3.2, "fuel_type": "Diesel + Reefer Engine", "status": "AVAILABLE", "current_fuel_pct": 88, "reefer_temp_c": 4.5},
        {"id": "V-103", "name": "Ashok Leyland 1920 (Medium Freight)", "capacity_kg": 12000, "height_m": 3.4, "fuel_type": "Diesel", "status": "AVAILABLE", "current_fuel_pct": 75},
        {"id": "V-104", "name": "Mahindra Furio 11 (Light Cargo)", "capacity_kg": 5000, "height_m": 2.9, "fuel_type": "Diesel", "status": "ON_TRIP", "current_fuel_pct": 60}
    ]

    matched = []
    for v in vehicles:
        if v["capacity_kg"] >= req.weight_kg:
            suitability = "HIGH"
            if req.is_perishable and "Reefers" not in v["name"]:
                suitability = "MEDIUM (Lacks active refrigeration)"
            matched.append({**v, "suitability": suitability})

    return {
        "requested_cargo": req.cargo_type,
        "requested_weight_kg": req.weight_kg,
        "recommended_vehicle": matched[0] if matched else vehicles[0],
        "available_fleet": matched
    }

@router.get("/compliance-check")
def get_compliance_checklist(origin: str = "Guwahati", destination: str = "Imphal"):
    return {
        "origin": origin,
        "destination": destination,
        "checkpoints": [
          {"name": "Assam State GST E-Way Bill", "status": "PASSED", "details": "EWB #889210491 active valid till 30-Sep"},
          {"name": "Nagaland Inner Line Permit (ILP)", "status": "PASSED", "details": "Commercial transit permit verified"},
          {"name": "Manipur Highway Pass", "status": "WARNING", "details": "Pass expires in 14 hours — renew at Mao Gate"},
          {"name": "FASTag Balance", "status": "PASSED", "details": "INR 2,450 available balance"},
          {"name": "Vehicle Weight & Axle Certificate", "status": "PASSED", "details": "Checked at Khanapara weighbridge (11.2 Tons)"}
        ],
        "overall_status": "READY_FOR_DISPATCH"
    }

@router.get("/driver-status/{driver_id}")
def get_driver_safety_status(driver_id: str = "D-101"):
    return {
        "driver_id": driver_id,
        "name": "Rajesh Sharma",
        "continuous_driving_hrs": 4.5,
        "max_allowed_hrs": 6.0,
        "fatigue_risk": "MODERATE",
        "drowsiness_alerts_count": 0,
        "recommended_rest_stop": "HPCL Hill Stop Kohima (Arriving in 22 mins)",
        "sos_status": "NORMAL"
    }
