import numpy as np


def calculate_separation(position1, position2):
    """
    Calculate 3D distance between two satellites.

    Positions must be in the same coordinate frame
    and at the same timestamp.
    """

    p1 = np.array(position1, dtype=float)
    p2 = np.array(position2, dtype=float)

    distance = np.linalg.norm(p2 - p1)

    return {
        "separation_km": float(distance),
        "separation_m": float(distance * 1000)
    }


def calculate_relative_velocity(velocity1, velocity2):
    """
    Calculate relative velocity between two satellites.
    """

    v1 = np.array(velocity1, dtype=float)
    v2 = np.array(velocity2, dtype=float)

    relative_velocity = np.linalg.norm(v2 - v1)

    return {
        "relative_velocity_km_s": float(relative_velocity)
    }
def calculate_tca(position1, position2, velocity1, velocity2):
    """
    Estimate Time of Closest Approach using
    linear relative motion.

    Positions: km
    Velocities: km/s
    """

    p1 = np.array(position1, dtype=float)
    p2 = np.array(position2, dtype=float)

    v1 = np.array(velocity1, dtype=float)
    v2 = np.array(velocity2, dtype=float)

    relative_position = p2 - p1
    relative_velocity = v2 - v1

    velocity_squared = np.dot(
        relative_velocity,
        relative_velocity
    )

    if velocity_squared == 0:
        return {
            "error": "Relative velocity is zero."
        }

    tca_seconds = -np.dot(
        relative_position,
        relative_velocity
    ) / velocity_squared

    closest_position = (
        relative_position + relative_velocity * tca_seconds
    )

    minimum_distance = np.linalg.norm(closest_position)

    return {
        "tca_seconds": float(tca_seconds),
        "tca_minutes": float(tca_seconds / 60),
        "minimum_separation_km": float(minimum_distance),
        "is_future_event": bool(tca_seconds >= 0)
    }