# 🛰️ ORBITGUARD
### Intelligent Space Debris Monitoring and Collision Alert System

ORBITGUARD is a software-based space monitoring project designed to collect satellite orbital data, predict future orbital positions, identify potential close approaches, and generate explainable collision-risk alerts.

The project aims to make satellite monitoring more accessible through an interactive dashboard and an intelligent backend.

## 🎯 Project Objectives

- Collect satellite orbital data from CelesTrak.
- Propagate satellite positions using the SGP4 orbital model.
- Analyse the relative positions and velocities of space objects.
- Estimate Time of Closest Approach (TCA).
- Screen close approaches and classify potential risks.
- Generate alerts with understandable explanations.
- Store historical encounter information for future analysis.
- Present orbital information through an interactive web dashboard.

## ⚙️ Key Features

1. **Satellite Data Collection** – Retrieves orbital records from CelesTrak.
2. **Orbital Prediction** – Uses SGP4 to calculate satellite positions and velocities.
3. **Closest Approach Analysis** – Calculates separation and relative velocity.
4. **TCA Estimation** – Estimates the time of closest approach using relative motion.
5. **Risk Assessment** – Classifies encounters as LOW, MEDIUM, HIGH, or CRITICAL using prototype screening rules.
6. **Collision Alerts** – Generates alerts with reasons and encounter information.
7. **Interactive Dashboard** – Displays project information and monitoring results.

## 🧰 Technology Stack

| Component | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Backend | Python, FastAPI |
| Orbital Mechanics | SGP4 |
| Numerical Computation | NumPy |
| Data Collection | CelesTrak API |
| Database | Supabase |
| Version Control | Git and GitHub |
| Development Environment | Visual Studio Code |

## 🏗️ Project Architecture

```text
ORBITGUARD/
│
├── backend/
│   ├── app/
│   │   ├── data_collection/
│   │   ├── orbital_engine/
│   │   ├── collision_engine/
│   │   ├── risk_engine/
│   │   └── alert_engine/
│   ├── test_propagator.py
│   ├── test_collision.py
│   ├── test_risk.py
│   └── test_alert.py
│
├── frontend/
│   ├── app/
│   ├── public/
│   └── package.json
│
└── .gitignore
```

## 🚀 Current Development Status

**Implemented**
- FastAPI backend setup.
- CelesTrak satellite data retrieval.
- SGP4 orbital propagation.
- Relative separation and velocity calculations.
- Prototype TCA estimation.
- Initial risk classification.
- Alert generation.
- Initial Next.js dashboard.
- GitHub repository setup.

**Planned Enhancements**
- Multi-satellite encounter analysis.
- More complete trajectory-based TCA search and refinement.
- Improved uncertainty-aware risk assessment.
- Historical encounter storage using Supabase.
- Live frontend-backend integration.
- Interactive 3D Earth and orbital visualisation.
- Automated monitoring and alert updates.
- Prediction validation and accuracy analysis.

## ⚠️ Scientific Limitations

ORBITGUARD is currently an educational prototype, not an operational collision-avoidance system.

- A close approach does not automatically mean a collision.
- Current risk thresholds are illustrative prototype screening rules.
- Collision probability requires adequate uncertainty and covariance information; it is not inferred from distance alone.
- Current TCA estimation uses a linear relative-motion approximation and requires further trajectory refinement.

## 🔮 Future Vision

The long-term vision is to develop ORBITGUARD into an intelligent monitoring platform that can help researchers and satellite operators understand orbital encounters, evaluate potential risks, and receive timely, explainable alerts.

## 👩‍💻 Development

This project is being developed as a student-led software project, with a focus on space technology, orbital mechanics, data analysis, and intelligent monitoring systems.

**Project Name:** ORBITGUARD  
**Category:** Space Technology / Aerospace / AI-assisted Monitoring  
**Status:** Prototype under development

---

*Building a safer and more sustainable space environment through intelligent monitoring.*
