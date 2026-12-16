
from fastapi import FastAPI

app = FastAPI(
    title="Soul Pet ML Recommendation API",
    description="Machine Learning service for pet adoption recommendations.",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to Soul Pet ML Recommendation Service",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {
        "service": "Soul Pet ML Service",
        "status": "healthy"
    }
