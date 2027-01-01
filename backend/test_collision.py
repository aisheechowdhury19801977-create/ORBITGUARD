from app.collision_engine.closest_approach import (
    calculate_separation,
    calculate_relative_velocity,
    calculate_tca
)

satellite1_position = [7000, 0, 0]
satellite2_position = [7005, 0, 0]

satellite1_velocity = [0, 7.5, 0]
satellite2_velocity = [-0.1, 7.4, 0]

print("Separation:")
print(calculate_separation(
    satellite1_position,
    satellite2_position
))

print("\nRelative velocity:")
print(calculate_relative_velocity(
    satellite1_velocity,
    satellite2_velocity
))

print("\nTime of Closest Approach:")
print(calculate_tca(
    satellite1_position,
    satellite2_position,
    satellite1_velocity,
    satellite2_velocity
))