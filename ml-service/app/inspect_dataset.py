
import pandas as pd
from pathlib import Path

# Get dataset path
BASE_DIR = Path(__file__).resolve().parents[1]
DATASET_PATH = BASE_DIR / "datasets" / "raw" / "soulpet__pets.csv"

# Load dataset
df = pd.read_csv(DATASET_PATH)

print("\n========== DATASET INFORMATION ==========")
print("Dataset Shape:", df.shape)

print("\n========== COLUMN NAMES ==========")
print(df.columns.tolist())

print("\n========== DATA TYPES ==========")
print(df.dtypes)

print("\n========== FIRST 5 ROWS ==========")
print(df.head())

print("\n========== SPECIES DISTRIBUTION ==========")
print(df["species"].value_counts())

print("\n========== MISSING VALUES ==========")
print(df.isnull().sum())

print("\n========== DUPLICATE ROWS ==========")
print(df.duplicated().sum())

print("\n========== NUMERICAL SUMMARY ==========")
print(df.describe())
