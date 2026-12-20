from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.orm import Session

from app.database.connection import get_db

from app.database.models import Church

from app.schemas.church import NearbyChurchRequest

from app.services.google_maps_service import GoogleMapsService


import traceback
import httpx


router = APIRouter()

google_maps = GoogleMapsService()


@router.get("/")
async def church_status():

    return {
        "status": "success",
        "message": "SDA Church Discovery API is running"
    }


@router.post("/nearby/")
async def find_nearby_churches(
    request: NearbyChurchRequest,
    db: Session = Depends(get_db)
):

    try:

        # 1. Search Google Places

        places = await google_maps.search_sda_churches(
            latitude=request.latitude,
            longitude=request.longitude,
            radius_km=request.radius_km
        )

        if not places:

            return {
                "status": "success",
                "total": 0,
                "churches": []
            }

        # 2. Get Google Place IDs of verified SDA churches

        place_ids = [
            place["id"]
            for place in places
            if place.get("id")
        ]

        verified_churches = db.query(Church).filter(
            Church.google_place_id.in_(place_ids),
            Church.verified == True,
            Church.active == True
        ).all()

        verified_ids = {
            church.google_place_id
            for church in verified_churches
        }

        # 3. Calculate actual road distances

        routes = await google_maps.calculate_road_distances(
            latitude=request.latitude,
            longitude=request.longitude,
            places=places
        )

        route_lookup = {}

        for route in routes:

            if route.get("status", {}).get("code", 0) != 0:
                continue

            if route.get("condition") != "ROUTE_EXISTS":
                continue

            route_lookup[route.get("destinationIndex")] = route

        # 4. Format results

        results = []

        for index, place in enumerate(places):

            place_id = place.get("id")

            is_verified = place_id in verified_ids

            # Do not display unverified churches when verified_only is enabled

            if request.verified_only and not is_verified:
                continue

            route = route_lookup.get(index)

            if not route:
                continue

            distance_meters = route.get("distanceMeters")

            duration_seconds = route.get("duration")

            if distance_meters is None or duration_seconds is None:
                continue

            distance_km = round(
                distance_meters / 1000,
                2
            )

            duration_minutes = round(
                int(duration_seconds.rstrip("s")) / 60
            )

            # Apply the road-distance radius

            if distance_km > request.radius_km:
                continue

            location = place.get("location", {})

            results.append({

                "google_place_id": place_id,

                "name": place.get(
                    "displayName", {}
                ).get("text", "Unknown Church"),

                "address": place.get(
                    "formattedAddress"
                ),

                "latitude": location.get("latitude"),

                "longitude": location.get("longitude"),

                "phone": place.get(
                    "nationalPhoneNumber"
                ),

                "website": place.get(
                    "websiteUri"
                ),

                "google_maps_url": place.get(
                    "googleMapsUri"
                ),

                "distance_km": distance_km,

                "travel_time_minutes": duration_minutes,

                "verified_sda": is_verified

            })

        # 5. Sort by road distance

        results.sort(
            key=lambda church: church["distance_km"]
        )

        return {

            "status": "success",

            "total": len(results),

            "radius_km": request.radius_km,

            "churches": results

        }

    except httpx.HTTPStatusError as error:

        print("\n========== GOOGLE API ERROR ==========")
        print("Status Code:", error.response.status_code)
        print("Response:", error.response.text)
        print("======================================\n")

        raise HTTPException(
            status_code=502,
            detail="Google Maps API request failed. Check backend terminal."
        )

    except Exception as error:

        print("\n========== INTERNAL ERROR ==========")
        traceback.print_exc()
        print("====================================\n")

        raise HTTPException(
            status_code=500,
            detail="Internal church discovery error. Check backend terminal."
        )