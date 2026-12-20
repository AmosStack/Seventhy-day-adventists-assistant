import os
import httpx

from dotenv import load_dotenv

load_dotenv()

GOOGLE_API_KEY = os.getenv("GOOGLE_MAPS_API_KEY")

PLACES_URL = (
    "https://places.googleapis.com/v1/places:searchText"
)

ROUTES_URL = (
    "https://routes.googleapis.com/distanceMatrix/v2:computeRouteMatrix"
)


class GoogleMapsService:

    def __init__(self):

        if not GOOGLE_API_KEY:
            raise RuntimeError(
                "GOOGLE_MAPS_API_KEY is missing from .env"
            )

        self.api_key = GOOGLE_API_KEY

    async def search_sda_churches(
        self,
        latitude: float,
        longitude: float,
        radius_km: float = 50
    ):

        headers = {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": self.api_key,
            "X-Goog-FieldMask": (
                "places.id,"
                "places.displayName,"
                "places.formattedAddress,"
                "places.location,"
                "places.nationalPhoneNumber,"
                "places.websiteUri,"
                "places.googleMapsUri"
            )
        }

        payload = {
            "textQuery": "Seventh-day Adventist Church",
            "maxResultCount": 20,
            "languageCode": "en",
            "locationBias": {
                "circle": {
                    "center": {
                        "latitude": latitude,
                        "longitude": longitude
                    },
                    "radius": radius_km * 1000
                }
            }
        }

        async with httpx.AsyncClient(timeout=30) as client:

            response = await client.post(
                PLACES_URL,
                headers=headers,
                json=payload
            )

            response.raise_for_status()

            data = response.json()

        return data.get("places", [])

    async def calculate_road_distances(
        self,
        latitude: float,
        longitude: float,
        places: list
    ):

        if not places:
            return []

        headers = {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": self.api_key,
            "X-Goog-FieldMask": (
                "originIndex,"
                "destinationIndex,"
                "status,"
                "condition,"
                "distanceMeters,"
                "duration"
            )
        }

        destinations = []

        for place in places:

            location = place.get("location", {})

            destinations.append({
                "waypoint": {
                    "location": {
                        "latLng": {
                            "latitude": location["latitude"],
                            "longitude": location["longitude"]
                        }
                    }
                }
            })

        payload = {

            "origins": [
                {
                    "waypoint": {
                        "location": {
                            "latLng": {
                                "latitude": latitude,
                                "longitude": longitude
                            }
                        }
                    }
                }
            ],

            "destinations": destinations,

            "travelMode": "DRIVE",

            "routingPreference": "TRAFFIC_UNAWARE"

        }

        async with httpx.AsyncClient(timeout=30) as client:

            response = await client.post(
                ROUTES_URL,
                headers=headers,
                json=payload
            )

            response.raise_for_status()

            data = response.json()

        return data