import requests

CELESTRAK_URL = "https://celestrak.org/NORAD/elements/gp.php"


def get_satellite_data(group="stations", format="json"):
    params = {
        "GROUP": group,
        "FORMAT": format
    }

    try:
        response = requests.get(
            CELESTRAK_URL,
            params=params,
            timeout=30
        )

        response.raise_for_status()

        return response.json() if format == "json" else response.text

    except requests.RequestException as error:
        return {
            "error": str(error)
        }