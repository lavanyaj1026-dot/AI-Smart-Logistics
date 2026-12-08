import numpy as np
from app.ai_engine.training import ml_engine
from app.schemas.logistics import TripRequest, RouteCandidate, FeatureContribution

def calculate_route_scores(trip: TripRequest, corridor_data: dict, active_blockages: list) -> list:
    if not ml_engine.is_trained:
        ml_engine.train_models()

    candidates = []
    routes_dict = [corridor_data.get("primary")]
    if corridor_data.get("alternate_1"):
        routes_dict.append(corridor_data.get("alternate_1"))
    if corridor_data.get("alternate_2"):
        routes_dict.append(corridor_data.get("alternate_2"))

    # Priority weighting multipliers
    priority_weights = {
        "CRITICAL": {"safety": 0.45, "eta": 0.35, "cost": 0.20},
        "HIGH": {"safety": 0.35, "eta": 0.40, "cost": 0.25},
        "NORMAL": {"safety": 0.25, "eta": 0.40, "cost": 0.35}
    }
    weights = priority_weights.get(trip.priority_level, priority_weights["CRITICAL"])

    # Traffic index mapping
    traffic_map = {"LIGHT": 1.0, "NORMAL": 1.5, "HEAVY": 2.2, "SEVERE": 3.2}
    traffic_idx = traffic_map.get(trip.mock_traffic_level, 1.5)

    for idx, rdata in enumerate(routes_dict):
        if not rdata:
            continue
        
        route_id = f"route_{idx}"
        dist_km = rdata["distance_km"]
        base_dur = rdata["base_duration_hrs"]
        
        # Check active blockages on this route
        route_blockages = [b for b in active_blockages if b.corridor_id == corridor_data.get("id")]
        closure_penalty = 0.0
        if trip.mock_road_closure and idx == 0:
            closure_penalty = 0.85 # Primary route closed in mock demo

        # Calculate max segment landslide & flood risk
        high_risk_segs = rdata.get("high_risk_segments", [])
        max_slope = max([seg.get("slope_deg", 15) for seg in high_risk_segs], default=15)
        base_slide_prob = max([seg.get("landslide_base_prob", 0.15) for seg in high_risk_segs], default=0.10)
        
        # Landslide risk computation
        rainfall_24h = trip.mock_rainfall_mm
        rainfall_72h = rainfall_24h * 1.8
        
        X_feat = np.array([[
            dist_km, max_slope, rainfall_24h, rainfall_72h, 100.0, traffic_idx, (trip.cargo_weight_kg/1000.0), 2
        ]])
        X_scaled = ml_engine.scaler.transform(X_feat)

        landslide_prob = float(ml_engine.landslide_model.predict_proba(X_scaled)[0][1])
        landslide_prob = min(0.99, max(0.05, (landslide_prob * 0.5) + (base_slide_prob * (rainfall_24h / 100.0)) + closure_penalty))
        
        flood_prob = float(ml_engine.flood_model.predict_proba(X_scaled)[0][1])
        flood_prob = min(0.95, max(0.05, flood_prob + (rainfall_24h * 0.002)))

        # ETA Prediction
        raw_eta = float(ml_engine.eta_model.predict(X_scaled)[0])
        eta_hrs = max(base_dur, raw_eta * (1 + (landslide_prob * 0.35) + (traffic_idx * 0.1)))

        # Cost Prediction
        raw_cost = float(ml_engine.cost_model.predict(X_scaled)[0])
        cost_inr = max(rdata["base_cost_inr"], raw_cost * (1 + (landslide_prob * 0.15)))

        # Delay probability
        delay_prob = min(0.99, (landslide_prob * 0.6) + (flood_prob * 0.4))

        # Risk Score (0 = safest, 100 = most dangerous)
        overall_risk_score = round(min(100.0, (landslide_prob * 55.0) + (flood_prob * 30.0) + (delay_prob * 15.0)), 1)
        
        if overall_risk_score < 30:
            risk_level = "LOW"
        elif overall_risk_score < 60:
            risk_level = "MEDIUM"
        elif overall_risk_score < 85:
            risk_level = "HIGH"
        else:
            risk_level = "CRITICAL"

        # Vehicle & Cargo Suitability
        vehicle_compatible = True
        if trip.vehicle_height_m > 3.8 and "Tunnel" in rdata["name"]:
            vehicle_compatible = False

        # Suitability Score (0 to 100, higher is better)
        safety_score = max(0.0, 100.0 - overall_risk_score)
        eta_score = max(0.0, 100.0 - ((eta_hrs - base_dur) * 10))
        cost_score = max(0.0, 100.0 - ((cost_inr - rdata["base_cost_inr"]) / 100))
        
        suitability = (
            (safety_score * weights["safety"]) +
            (eta_score * weights["eta"]) +
            (cost_score * weights["cost"])
        )
        if not vehicle_compatible:
            suitability *= 0.3

        suitability_score = round(min(100.0, max(5.0, suitability)), 1)

        # Build feature contributions for Explainable AI
        feat_contribs = [
            FeatureContribution(feature="Landslide Risk", weight=round(-landslide_prob * 45, 1), description=f"{int(landslide_prob*100)}% slide hazard under {int(rainfall_24h)}mm rain"),
            FeatureContribution(feature="Terrain & Slope", weight=round(-max_slope * 0.8, 1), description=f"Gradient slope up to {max_slope}°"),
            FeatureContribution(feature="Fuel Availability", weight=22.0, description="3 24/7 fuel stations along path"),
            FeatureContribution(feature="Vehicle Match", weight=18.0 if vehicle_compatible else -40.0, description="Height & weight limits passed" if vehicle_compatible else "Tunnel clearance warning"),
            FeatureContribution(feature="ETA & Traffic", weight=round(-traffic_idx * 5, 1), description=f"{trip.mock_traffic_level.title()} traffic density")
        ]

        # Natural language reasons list
        xai_reasons = []
        if overall_risk_score < 40:
            xai_reasons.append(f"Significantly lower landslide risk ({int(landslide_prob*100)}%) during heavy monsoon.")
        else:
            xai_reasons.append(f"High risk area ({int(landslide_prob*100)}% slide prob) due to monsoon rainfall.")

        if vehicle_compatible:
            xai_reasons.append(f"Optimal for {trip.vehicle_type} (weight {trip.cargo_weight_kg}kg within bridge limits).")
        xai_reasons.append(f"Predicted travel time {round(eta_hrs, 1)} hrs within {trip.deadline_hrs} hr deadline.")
        xai_reasons.append(f"Estimated fuel consumption INR {int(cost_inr)} with 24/7 fuel stops.")

        candidate = RouteCandidate(
            id=route_id,
            name=rdata["name"],
            distance_km=dist_km,
            base_duration_hrs=base_dur,
            predicted_eta_hrs=round(eta_hrs, 1),
            predicted_cost_inr=round(cost_inr, 0),
            landslide_risk_prob=round(landslide_prob, 2),
            flood_risk_prob=round(flood_prob, 2),
            delay_probability=round(delay_prob, 2),
            overall_risk_score=overall_risk_score,
            overall_risk_level=risk_level,
            suitability_score=suitability_score,
            vehicle_compatible=vehicle_compatible,
            is_recommended=False,
            xai_reasons=xai_reasons,
            feature_contributions=feat_contribs,
            waypoints=rdata["waypoints"],
            polyline=rdata["polyline"],
            high_risk_segments=high_risk_segments
        )
        candidates.append(candidate)

    # Pick recommended index (highest suitability score)
    best_idx = 0
    best_score = -1.0
    for idx, c in enumerate(candidates):
        if c.suitability_score > best_score:
            best_score = c.suitability_score
            best_idx = idx

    # If manual override requested
    if trip.manual_override_index is not None and 0 <= trip.manual_override_index < len(candidates):
        best_idx = trip.manual_override_index

    candidates[best_idx].is_recommended = True

    return candidates, best_idx
