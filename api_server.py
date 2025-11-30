from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from main import CognitiveLoadBalancer
import tempfile
import os
from typing import Optional, Dict, Tuple

app = FastAPI(title="Burnout Sentinel API", version="1.0.0")

# Allow local development from a separate frontend (file:// or another port)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

sentinel = CognitiveLoadBalancer()

DATASET_MAP: Dict[str, Tuple[str, str]] = {
    "sample": ("data/sample_data.csv", "web_user_sample"),
    "october_2025": ("data/burnout_sentinel_october_2025.csv", "web_user_oct2025"),
    # Upload dataset is handled separately
}


@app.post("/api/analyze")
async def analyze(
    dataset_choice: str = Form(...),
    file: Optional[UploadFile] = File(None),
):
    """Run the Cognitive Load Balancer analysis and return the full report.

    - dataset_choice: "sample", "october_2025", or "upload".
    - file: CSV upload when dataset_choice == "upload".
    """
    temp_path: Optional[str] = None

    try:
        choice = dataset_choice.lower()

        if choice in DATASET_MAP:
            data_file, user_id = DATASET_MAP[choice]
        elif choice == "upload":
            # For uploads, we'll use the november_2025.csv as the base dataset
            # but allow users to upload their own CSV files
            if file is not None:
                # Use uploaded file
                suffix = os.path.splitext(file.filename or "uploaded.csv")[1] or ".csv"
                fd, temp_path = tempfile.mkstemp(suffix=suffix)
                with os.fdopen(fd, "wb") as tmp:
                    content = await file.read()
                    tmp.write(content)
                data_file = temp_path
                user_id = "web_user_nov2025_upload"
            else:
                # Use default november dataset when no file is uploaded
                data_file = "data/november_2025.csv"
                user_id = "web_user_nov2025"
        else:
            raise HTTPException(status_code=400, detail="Invalid dataset_choice")

        # Reuse the existing analysis pipeline.
        # For the large October 2025 dataset, we skip live LLM calls to keep
        # latency low in the prototype. Other datasets still use Gemini.
        use_llm = choice != "october_2025"
        report = sentinel.run_analysis_pipeline(user_id, data_file, use_llm=use_llm)

        # run_analysis_pipeline already returns JSON-serializable data
        return report

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if temp_path and os.path.exists(temp_path):
            try:
                os.remove(temp_path)
            except OSError:
                pass


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
