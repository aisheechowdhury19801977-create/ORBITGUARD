from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.data_collection.celestrak import get_satellite_data
from app.risk_engine.risk_assessment import assess_risk
from app.alert_engine.alert_manager import generate_alert
from app.encounter_storage import save_encounter
from app.orbital_engine.multi_propagator import get_propagated_satellites
from app.collision_engine.encounter_analyzer import analyze_encounters

app = FastAPI(
    title="ORBITGUARD API",
    description="Intelligent Space Debris Monitoring and Collision Alert System",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:3000",
    "https://orbitguard-helix-7ba3.vercel.app",
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "project": "ORBITGUARD",
        "message": "Space monitoring backend is running!",
        "status": "Operational"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy",
        "module": "Backend"
    }
@app.get("/satellites")
def satellites(group: str = "stations"):
    return get_satellite_data(group=group, format="json")
from app.risk_engine.risk_assessment import assess_risk


@app.get("/risk-assessment")
def risk_assessment(
    separation_km: float,
    relative_velocity_km_s: float
):
    return assess_risk(
        separation_km=separation_km,
        relative_velocity_km_s=relative_velocity_km_s
    )
@app.get("/generate-alert")
def create_alert(
    separation_km: float,
    relative_velocity_km_s: float
):
    risk = assess_risk(
        separation_km=separation_km,
        relative_velocity_km_s=relative_velocity_km_s
    )

    return generate_alert(risk)
@app.post("/encounters")
def create_encounter(encounter: dict):
    try:
        saved_record = save_encounter(encounter)
        return {
            "status": "success",
            "message": "Encounter saved successfully",
            "data": saved_record
        }
    except ValueError as error:
        return {
            "status": "error",
            "message": str(error)
        }
@app.get("/encounters")
def get_encounters():
    satellites = get_propagated_satellites()
    encounters = analyze_encounters(satellites)

    return {
        "total_satellites": len(satellites),
        "total_encounters": len(encounters),
        "encounters": encounters,
        "assessment_type": "linear_screening_only"
    }