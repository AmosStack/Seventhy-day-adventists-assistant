from pydantic import BaseModel, Field


class NearbyChurchRequest(BaseModel):

    latitude: float = Field(
        ge=-90,
        le=90
    )

    longitude: float = Field(
        ge=-180,
        le=180
    )

    radius_km: float = Field(
        default=50,
        gt=0,
        le=100
    )

    verified_only: bool = True