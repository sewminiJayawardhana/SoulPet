
import pandas as pd
import joblib

from pathlib import Path
from sklearn.metrics.pairwise import cosine_similarity


# Project paths
BASE_DIR = Path(__file__).resolve().parents[1]

DATASET_PATH = BASE_DIR / "datasets" / "processed" / "pets_cleaned.csv"
PREPROCESSOR_PATH = BASE_DIR / "models" / "pet_preprocessor.joblib"
FEATURE_MATRIX_PATH = BASE_DIR / "models" / "pet_feature_matrix.joblib"


class PetRecommendationModel:

    def __init__(self):

        # Load processed pet dataset
        self.pets = pd.read_csv(DATASET_PATH)

        # Load preprocessing pipeline
        self.preprocessor = joblib.load(PREPROCESSOR_PATH)

        # Load transformed pet features
        self.pet_features = joblib.load(FEATURE_MATRIX_PATH)

        print("Pet Recommendation Model Loaded Successfully!")


    def recommend_pets(self, preferences, top_n=5):

        # Default user preferences
        user_data = {
            "species": "Any",
            "breed": "Any",
            "size": "Medium",
            "energy_level": "Medium",
            "temperament": "Friendly",
            "suitable_environment": "Apartment",
            "owner_experience_required": "Beginner",
            "grooming_needs": "Medium",
            "age_months": 60,
            "daily_exercise_minutes": 45,
            "good_with_children": 0,
            "good_with_other_pets": 0,
        }

        # Update defaults with user preferences
        user_data.update(preferences)

        # Convert user preferences into DataFrame
        user_df = pd.DataFrame([user_data])

        # Transform user preferences
        user_features = self.preprocessor.transform(user_df)

        # Calculate cosine similarity
        similarities = cosine_similarity(
            user_features,
            self.pet_features
        )[0]

        # Add similarity scores
        results = self.pets.copy()
        results["compatibility_score"] = similarities * 100

        # Filter by preferred species if selected
        preferred_species = user_data["species"]

        if preferred_species in ["Dog", "Cat"]:
            results = results[
                results["species"] == preferred_species
            ]

        # Sort by compatibility score
        results = results.sort_values(
            by="compatibility_score",
            ascending=False
        )

        # Return top recommendations
        recommended_pets = results.head(top_n)

        # Format response
        output = recommended_pets[
            [
                "pet_id",
                "name",
                "species",
                "breed",
                "age_months",
                "size",
                "energy_level",
                "temperament",
                "suitable_environment",
                "good_with_children",
                "good_with_other_pets",
                "adoption_fee_lkr",
                "compatibility_score",
            ]
        ].copy()

        output["compatibility_score"] = (
            output["compatibility_score"].round(2)
        )

        return output.to_dict(orient="records")


# Test the recommendation model
if __name__ == "__main__":

    model = PetRecommendationModel()

    # Sample user preferences
    user_preferences = {
        "species": "Dog",
        "breed": "Any",
        "size": "Medium",
        "energy_level": "Low",
        "temperament": "Friendly",
        "suitable_environment": "Apartment",
        "owner_experience_required": "Beginner",
        "grooming_needs": "Low",
        "age_months": 60,
        "daily_exercise_minutes": 30,
        "good_with_children": 1,
        "good_with_other_pets": 1,
    }

    # Get recommendations
    recommendations = model.recommend_pets(
        preferences=user_preferences,
        top_n=5
    )

    print("\n========== TOP PET RECOMMENDATIONS ==========")

    for index, pet in enumerate(recommendations, start=1):

        print(f"\nRank: {index}")
        print("Pet Name:", pet["name"])
        print("Species:", pet["species"])
        print("Breed:", pet["breed"])
        print("Compatibility:", pet["compatibility_score"], "%")
        print("Environment:", pet["suitable_environment"])

    print("\nRecommendation completed successfully!")
