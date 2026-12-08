from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

class TripRequest(BaseModel):
    source: str = Field(..., example="Guwahati")
    destination: str = Field(..., example="Imphal")
    cargo_type: str = Field("Emergency Medicines", example="Emergency Medicines")
    cargo_weight_kg: float = Field(3500, example=3500)
    vehicle_type: str = Field("Medium Freight Truck", example="Medium Freight Truck")
    vehicle_capacity_kg: float = Field(6000, example=6000)
    vehicle_height_m: float = Field(3.2, example=3.2)
    deadline_hrs: float = Field(18.0, example=18.0)
    priority_level: str = Field("CRITICAL", example="CRITICAL") # CRITICAL, HIGH, NORMAL
    fuel_level_pct: float = Field(85, example=85)
    driver_name: str = Field("Rajesh Sharma", example="Rajesh Sharma")
    mock_rainfall_mm: float = Field(120.0, example=120.0) # 24h rainfall
    mock_traffic_level: str = Field("NORMAL", example="NORMAL") # LIGHT, NORMAL, HEAVY, SEVERE
    mock_road_closure: bool = Field(False, example=False)
    manual_override_index: Optional[int] = None

class FeatureContribution(BaseModel):
    feature: str
    weight: float
    description: str

class RouteCandidate(BaseModel):
    id: str
    name: str
    distance_km: float
    base_duration_hrs: float
    predicted_eta_hrs: float
    predicted_cost_inr: float
    landslide_risk_prob: float
    flood_risk_prob: float
    delay_probability: float
    overall_risk_score: float # 0 to 100
    overall_risk_level: str # LOW, MEDIUM, HIGH, CRITICAL
    suitability_score: float # 0 to 100
    vehicle_compatible: bool
    is_recommended: bool
    xai_reasons: List[str]
    feature_contributions: List[FeatureContribution]
    waypoints: List[Dict[str, Any]]
    polyline: List[List[float]]
    high_risk_segments: List[Dict[str, Any]]

class TripOptimizationResponse(BaseModel):
    corridor_id: str
    origin: str
    destination: str
    recommended_route_name: str
    recommended_route_index: int
    confidence_pct: float
    safe_travel_window_msg: str
    weather_summary: str
    candidate_routes: List[RouteCandidate]
    landmarks: Dict[str, Any]

class BlockageCreate(BaseModel):
    blockage_type: str # Landslide, Flood, Broken Bridge, Bandh, Accident, Road Damage
    location_name: str
    lat: float
    lng: float
    corridor_id: str
    description: str
    severity: str = "HIGH" # LOW, MEDIUM, HIGH, CRITICAL
    ttl_hours: int = 12

class BlockageResponse(BaseModel):
    id: str
    blockage_type: str
    location_name: str
    lat: float
    lng: float
    corridor_id: str
    upvotes: int
    description: str
    severity: str
    created_at: str
    expires_at: str
    ttl_remaining_mins: int
    verified: bool

class AuditLogCreate(BaseModel):
    origin: str
    destination: str
    cargo_type: str
    vehicle_type: str
    selected_route: str
    confidence_pct: float
    landslide_risk_level: str
    flood_risk_level: str
    eta_hours: float
    cost_inr: float
    manual_override: bool = False
    override_reason: Optional[str] = None
    reasons: List[str] = []
    feature_contributions: List[Dict[str, Any]] = []

class MultiStopRequest(BaseModel):
    origin: str = "Guwahati Depot"
    stops: List[Dict[str, Any]] # [{"name": "Nagaon Village Hub", "lat": 26.35, "lng": 92.68, "demand_kg": 500, "window": "09:00 - 12:00"}]

class MultiStopResponse(BaseModel):
    original_distance_km: float
    optimized_distance_km: float
    distance_saved_km: float
    percentage_saved: float
    stop_sequence: List[Dict[str, Any]]
    return_load_matching: Dict[str, Any]
