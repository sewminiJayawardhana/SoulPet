
import pandas as pd
import joblib

from pathlib import Path
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler


# Project paths
BASE_DIR = Path(__file__).resolve().parents[1]

RAW_PATH = BASE_DIR / "datasets" / "raw" / "soulpet__pets.csv"
PROCESSED_DIR = BASE_DIR / "datasets" / "processed"
MODEL_DIR = BASE_DIR / "models"

PROCESSED_DIR.mkdir(parents=True, exist_ok=True)
MODEL_DIR.mkdir(parents=True, exist_ok=True)


# Load dataset
df = pd.read_csv(RAW_PATH)

# Select recommendation features
categorical_features = [
    "species",
    "breed",
    "size",
    "energy_level",
    "temperament",
    "suitable_environment",
    "owner_experience_required",
    "grooming_needs",
]

numerical_features = [
    "age_months",
    "daily_exercise_minutes",
]

boolean_features = [
    "good_with_children",
    "good_with_other_pets",
]

feature_columns = (
    categorical_features
    + numerical_features
    + boolean_features
)

# Keep only relevant recommendation features
X = df[feature_columns].copy()

# Convert boolean values to integers
for column in boolean_features:
    X[column] = X[column].astype(int)


# Preprocessing pipeline
preprocessor = ColumnTransformer(
    transformers=[
        (
            "categorical",
            OneHotEncoder(handle_unknown="ignore"),
            categorical_features,
        ),
        (
            "numerical",
            StandardScaler(),
            numerical_features,
        ),
        (
            "boolean",
            "passthrough",
            boolean_features,
        ),
    ]
)

# Fit and transform features
feature_matrix = preprocessor.fit_transform(X)


# Save cleaned dataset
df.to_csv(
    PROCESSED_DIR / "pets_cleaned.csv",
    index=False
)

# Save preprocessing pipeline
joblib.dump(
    preprocessor,
    MODEL_DIR / "pet_preprocessor.joblib"
)

# Save transformed feature matrix
joblib.dump(
    feature_matrix,
    MODEL_DIR / "pet_feature_matrix.joblib"
)


# Results
print("\n========== PREPROCESSING COMPLETED ==========")

print("Original Dataset Shape:", df.shape)
print("Selected Features:", len(feature_columns))
print("Transformed Feature Matrix:", feature_matrix.shape)

print("\nSaved Files:")
print("1. datasets/processed/pets_cleaned.csv")
print("2. models/pet_preprocessor.joblib")
print("3. models/pet_feature_matrix.joblib")

print("\nDogs and Cats:")
print(df["species"].value_counts())

print("\nDataset preprocessing successful!")
