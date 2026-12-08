import os

class Settings:
    PROJECT_NAME: str = "AI Smart Logistics for NER (SIH26002)"
    TAGLINE: str = "Smarter Routes. Safer Deliveries. Better Logistics."
    API_V1_STR: str = "/api/v1"
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL",
        "sqlite:///./ne_logistics.db"
    )
    MOCK_WEATHER_DEFAULT: bool = True

settings = Settings()
