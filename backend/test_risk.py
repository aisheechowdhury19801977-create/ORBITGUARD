from app.risk_engine.risk_assessment import assess_risk

result = assess_risk(
    separation_km=3.5355,
    relative_velocity_km_s=0.1414
)

print("ORBITGUARD RISK ASSESSMENT")
print("--------------------------")
print(result)