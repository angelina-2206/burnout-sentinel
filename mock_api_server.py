from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import json

app = FastAPI(title="Burnout Sentinel Mock API", version="1.0.0")

# Allow local development from a separate frontend (file:// or another port)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load mock data
def load_mock_data(dataset_choice):
    if dataset_choice == "sample":
        with open("weekly_report.json", "r") as f:
            return json.load(f)
    elif dataset_choice == "october_2025":
        with open("october_2025_workload_report.json", "r") as f:
            return json.load(f)
    else:
        # Default to sample data
        with open("weekly_report.json", "r") as f:
            return json.load(f)

@app.post("/api/analyze")
async def analyze(dataset_choice: str = "sample"):
    """Mock endpoint that returns pre-loaded analysis data"""
    try:
        mock_data = load_mock_data(dataset_choice)
        return mock_data
    except Exception as e:
        return {"error": f"Failed to load mock data: {str(e)}"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)