
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from typing import Literal

from app.recommendation_model import PetRecommendationModel


# Initialize FastAPI
app = FastAPI(
    title="Soul Pet ML Recommendation API",
    description="Machine Learning service for pet adoption recommendations.",
    version="1.0.0"
)


# Load recommendation model
recommendation_model = PetRecommendationModel()


# User preference request schema
class RecommendationRequest(BaseModel):

    species: Literal["Dog", "Cat", "Any"] = "Any"

    breed: str = "Any"

    size: Literal["Small", "Medium", "Large"] = "Medium"

    energy_level: Literal["Low", "Medium", "High"] = "Medium"

    temperament: str = "Friendly"

    suitable_environment: Literal[
        "Apartment",
        "House",
        "House with Yard"
    ] = "Apartment"

    owner_experience_required: Literal[
        "Beginner",
        "Some Experience",
        "Experienced"
    ] = "Beginner"

    grooming_needs: Literal["Low", "Medium", "High"] = "Medium"

    age_months: int = Field(default=60, ge=0, le=360)

    daily_exercise_minutes: int = Field(default=45, ge=0, le=600)

    good_with_children: bool = False

    good_with_other_pets: bool = False

    top_n: int = Field(default=5, ge=1, le=20)


# Home endpoint
@app.get("/")
def home():

    return {
        "message": "Welcome to Soul Pet ML Recommendation Service",
        "status": "running"
    }


# Health check endpoint
@app.get("/health")
def health_check():

    return {
        "service": "Soul Pet ML Service",
        "status": "healthy"
    }


# Pet recommendation endpoint
@app.post("/recommend")
def recommend_pets(request: RecommendationRequest):

    try:

        # Convert request into dictionary
        preferences = request.model_dump(
            exclude={"top_n"}
        )

        # Generate recommendations
        recommendations = recommendation_model.recommend_pets(
            preferences=preferences,
            top_n=request.top_n
        )

        return {
            "status": "success",
            "message": "Pet recommendations generated successfully",
            "count": len(recommendations),
            "preferences": preferences,
            "recommendations": recommendations
        }

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=f"Recommendation failed: {str(error)}"
        )
