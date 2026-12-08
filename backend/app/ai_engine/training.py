import numpy as np
import pandas as pd
from sklearn.ensemble import GradientBoostingRegressor, GradientBoostingClassifier, RandomForestClassifier
from sklearn.preprocessing import StandardScaler

class MLPipeline:
    def __init__(self):
        self.eta_model = GradientBoostingRegressor(n_estimators=50, random_state=42)
        self.landslide_model = GradientBoostingClassifier(n_estimators=50, random_state=42)
        self.flood_model = RandomForestClassifier(n_estimators=50, random_state=42)
        self.cost_model = GradientBoostingRegressor(n_estimators=50, random_state=42)
        self.scaler = StandardScaler()
        self.is_trained = False

    def generate_synthetic_ne_data(self, n_samples=1200):
        np.random.seed(42)
        distance = np.random.uniform(50, 600, n_samples)
        slope = np.random.uniform(2, 45, n_samples)
        rainfall_24h = np.random.uniform(0, 250, n_samples)
        rainfall_72h = rainfall_24h * np.random.uniform(1.2, 2.5, n_samples)
        river_proximity_m = np.random.uniform(10, 5000, n_samples)
        traffic_idx = np.random.uniform(1.0, 3.5, n_samples)
        vehicle_weight_tons = np.random.uniform(2.0, 25.0, n_samples)
        historical_slides = np.random.poisson(1.5, n_samples)

        # Target: actual_travel_time
        base_speed = 45.0 - (slope * 0.4) - (rainfall_24h * 0.08) - (traffic_idx * 5.0)
        base_speed = np.clip(base_speed, 12.0, 65.0)
        actual_time = (distance / base_speed) + (historical_slides * 0.5)

        # Target: landslide risk (1 if slide occurred)
        landslide_logits = (slope * 0.08) + (rainfall_72h * 0.015) + (historical_slides * 0.3) - 3.5
        landslide_prob = 1 / (1 + np.exp(-landslide_logits))
        landslide_occurred = (np.random.uniform(0, 1, n_samples) < landslide_prob).astype(int)

        # Target: flood risk
        flood_logits = (rainfall_24h * 0.02) - (river_proximity_m * 0.001) - (slope * 0.05) - 1.0
        flood_prob = 1 / (1 + np.exp(-flood_logits))
        flood_occurred = (np.random.uniform(0, 1, n_samples) < flood_prob).astype(int)

        # Target: trip cost in INR
        cost = (distance * 16.5) + (vehicle_weight_tons * distance * 0.45) + (actual_time * 120.0) + (landslide_occurred * 1500)

        df = pd.DataFrame({
            "distance": distance,
            "slope": slope,
            "rainfall_24h": rainfall_24h,
            "rainfall_72h": rainfall_72h,
            "river_proximity_m": river_proximity_m,
            "traffic_idx": traffic_idx,
            "vehicle_weight_tons": vehicle_weight_tons,
            "historical_slides": historical_slides,
            "actual_time": actual_time,
            "landslide_occurred": landslide_occurred,
            "flood_occurred": flood_occurred,
            "cost": cost
        })
        return df

    def train_models(self):
        print("[AI] Training Northeast India Logistics ML models on synthetic dataset...")
        df = self.generate_synthetic_ne_data()
        feature_cols = ["distance", "slope", "rainfall_24h", "rainfall_72h", "river_proximity_m", "traffic_idx", "vehicle_weight_tons", "historical_slides"]

        X = df[feature_cols]
        X_scaled = self.scaler.fit_transform(X)

        self.eta_model.fit(X_scaled, df["actual_time"])
        self.landslide_model.fit(X_scaled, df["landslide_occurred"])
        self.flood_model.fit(X_scaled, df["flood_occurred"])
        self.cost_model.fit(X_scaled, df["cost"])

        self.is_trained = True
        print("[AI] ML models trained successfully with high confidence.")

ml_engine = MLPipeline()
