# 🚚 AI SMART LOGISTICS FOR THE NORTHEAST REGION (NER) - SIH26002
**Tagline:** *Smarter Routes. Safer Deliveries. Better Logistics.*

---

## 📌 Executive Summary
**AI Smart Logistics for the Northeast Region (NER)** is a software-only, AI-powered decision support platform engineered specifically for the complex terrain, extreme monsoon rainfalls, high landslide frequencies, flash floods, and border permit challenges of Northeast India.

Unlike traditional commercial GPS systems that blindly select the shortest geometric path, our platform uses a **weighted multi-factor decision engine** to ensure that **the shortest route is never chosen if it carries critical landslide or flood hazards**.

---

## 🏗️ Architecture Diagram (Mermaid)

```mermaid
graph TD
    subgraph Client Layer
        React[React 18 + Vite Command Center]
        Leaflet[Leaflet Geospatial Map + Heatmaps]
        MobileHUD[Driver Mobile HUD + SOS]
        Recharts[Recharts XAI SHAP Visualizer]
    end

    subgraph Backend Micro-Services
        FastAPI[FastAPI Server Engine]
        Scoring[Weighted Multi-Factor Scorer]
        XAI[Explainable AI Engine]
        Blockage[Blockages & Upvotes Manager]
        Audit[Decision Audit Logger]
        LastMile[2-Opt Last Mile Optimizer]
        WS[WebSocket Telematics Stream]
    end

    subgraph Machine Learning & Spatial Data
        MLModels[scikit-learn Ensemble Models]
        ETAModel[GradientBoosting ETA Model]
        LandslideModel[Landslide Probability Classifier]
        FloodModel[RandomForest Flood Model]
        Corridors[Precomputed NE Spatial Corridors JSON]
    end

    subgraph Storage Layer
        SQLite[(SQLite Out-of-the-Box Fallback)]
        Postgres[(PostgreSQL Container)]
        IndexedDB[(IndexedDB Edge PWA Queue)]
    end

    React -->|REST API / WS| FastAPI
    FastAPI --> Scoring
    Scoring --> MLModels
    MLModels --> ETAModel
    MLModels --> LandslideModel
    MLModels --> FloodModel
    Scoring --> Corridors
    FastAPI --> Audit
    Audit --> SQLite
    Audit --> Postgres
    React --> IndexedDB
```

---

## 🚀 One-Command Launch Instructions

### Option A: Standard Local Execution (One Command)
```bash
# Windows
start.bat

# Linux / Mac
chmod +x start.sh && ./start.sh
```

### Option B: Docker Compose
```bash
docker compose up --build
```

Access the frontend command center at **`http://localhost:5173`** and the FastAPI backend at **`http://localhost:8000`**.

---

## 🎯 2-Minute Judge Presentation & Demo Script

> **"Respected Judges, welcome to AI Smart Logistics for the Northeast Region!"**
>
> 1. **The Problem:** In Northeast India, taking the shortest highway (like NH-2 via Kohima) during monsoon cloudbursts leads to stranded trucks, destroyed cold-chains, and multi-day delays due to sudden landslides.
> 2. **The Innovation:** Watch our 90-Second Hero Demo! We click **"RUN DEMO"**.
>    - An Emergency Medicine truck departs Guwahati bound for Imphal RIMS Hospital.
>    - At minute 0.30, monsoon rainfall hits 120mm/24h. The map pulses **CRITICAL RED** on the Kohima ridge.
>    - The traditional shortest route becomes unsafe. Our AI engine instantly evaluates alternate paths and issues a Web Speech voice alert: *"Landslide hazard detected. Rerouting via Silchar & Jiribam Bypass."*
>    - The driver, control room, and hospital receiver receive updated ETAs.
> 3. **Explainable AI (XAI):** Click **"Why this route?"** to see the exact factor contribution bar chart (SHAP scores)—showing a **78% reduction in landslide risk**.
> 4. **Resilience & Safety:** Works 100% offline with precomputed corridors, IndexedDB queue, 1-tap SOS siren, drowsiness fatigue check, and border permit checklist.

---

## 🔬 Limitations & Future Scope

### Current Limitations (Hackathon Prototype)
- **Synthetic Historical Dataset:** ML models are trained at startup on synthetic datasets calibrated to NE India topographies. Real-world deployment will plug into BRO (Border Roads Organisation) and IMD live sensor feeds.
- **Mock Weather Adapter:** Weather triggers use a realistic simulation mode with sliders for instant demo feedback.

### Future Scope Roadmap
- **Satellite InSAR & IoT Integration:** Integrate satellite synthetic aperture radar (InSAR) slope movement data with IoT sensors installed on landslide fences.
- **WhatsApp / SMS Gateway:** Direct SMS integration via Twilio / C-DOT emergency gateway.
- **Multilingual Voice Prompts:** Expand Web Speech prompts to Assamese, Manipuri, Khasi, Mizo, and Bengali dialects.

---

## 🏆 Official Closing Statement
> *"Predict the situation. Understand the risk. Choose the suitable route. Monitor the journey. Warn the driver. Protect critical cargo. Reroute when conditions change. Deliver safely and efficiently."*
