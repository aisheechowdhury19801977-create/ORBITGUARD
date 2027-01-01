from app.data_collection.celestrak import get_satellite_data
from app.orbital_engine.propagator import propagate_satellite


def main():
    data = get_satellite_data(group="stations", format="tle")

    if isinstance(data, dict) and "error" in data:
        print("Data error:", data["error"])
        return

    lines = data.splitlines()

    for i, line in enumerate(lines):
        if line.startswith("1 ") and i + 1 < len(lines):
            if lines[i + 1].startswith("2 "):
                tle_line1 = line
                tle_line2 = lines[i + 1]
                satellite_name = lines[i - 1] if i > 0 else "Unknown"

                result = propagate_satellite(tle_line1, tle_line2)

                print("Satellite:", satellite_name)
                print("Propagation result:", result)
                return

    print("No valid TLE pair found.")


if __name__ == "__main__":
    main()
