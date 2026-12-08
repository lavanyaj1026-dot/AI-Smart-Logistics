import datetime
from sqlalchemy import create_engine, Column, Integer, String, Float, Boolean, DateTime, Text
from sqlalchemy.orm import declarative_base, sessionmaker
from app.core.config import settings

# Fallback to SQLite if PostgreSQL is unavailable
try:
    engine = create_engine(
        settings.DATABASE_URL,
        connect_args={"check_same_thread": False} if "sqlite" in settings.DATABASE_URL else {}
    )
    # Test connection
    with engine.connect() as conn:
        pass
except Exception as e:
    print(f"[WARN] Failed connecting to {settings.DATABASE_URL}. Falling back to SQLite: {e}")
    engine = create_engine("sqlite:///./ne_logistics.db", connect_args={"check_same_thread": False})

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    origin = Column(String(100))
    destination = Column(String(100))
    cargo_type = Column(String(100))
    vehicle_type = Column(String(100))
    selected_route = Column(String(200))
    confidence_pct = Column(Float)
    landslide_risk_level = Column(String(50))
    flood_risk_level = Column(String(50))
    eta_hours = Column(Float)
    cost_inr = Column(Float)
    manual_override = Column(Boolean, default=False)
    override_reason = Column(Text, nullable=True)
    reasons_json = Column(Text)  # JSON string of reasons
    feature_contributions_json = Column(Text)  # JSON string of feature importance

class RoadBlockage(Base):
    __tablename__ = "road_blockages"

    id = Column(String(100), primary_key=True)
    blockage_type = Column(String(100))  # Landslide, Flood, Broken Bridge, Bandh, Accident
    location_name = Column(String(200))
    lat = Column(Float)
    lng = Column(Float)
    corridor_id = Column(String(100))
    upvotes = Column(Integer, default=1)
    description = Column(Text)
    severity = Column(String(50))  # LOW, MEDIUM, HIGH, CRITICAL
    photo_url = Column(String(300), nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    expires_at = Column(DateTime)
    verified = Column(Boolean, default=True)

def init_db():
    Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
