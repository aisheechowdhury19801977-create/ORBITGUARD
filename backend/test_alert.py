from app.risk_engine.risk_assessment import assess_risk
from app.alert_engine.alert_manager import generate_alert

risk = assess_risk(
    separation_km=3.5355,
    relative_velocity_km_s=0.1414
)

alert = generate_alert(risk)

print("ORBITGUARD ALERT SYSTEM")
print("-----------------------")
print(alert)