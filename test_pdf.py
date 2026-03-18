
import sys
import os
from datetime import datetime

# Add the project root to sys.path
sys.path.append(os.path.abspath(os.curdir))

from utils.pdf_generator import generate_pdf_report, generate_summary_pdf

report_data = {
    "timestamp": datetime.now().isoformat(),
    "session_id": "test_session",
    "data_analysis": {
        "metrics": {
            "meeting_count": 10,
            "total_meeting_hours": 15.5,
            "estimated_focus_time": 20,
            "back_to_back_meetings": 3,
            "after_hours_work": 2,
            "fragmentation_index": 0.5
        },
        "overload_analysis": {
            "risk_level": "Medium",
            "warnings": ["Back-to-back meetings", "High cognitive load"]
        }
    },
    "llm_insights": {
        "patterns": ["Morning peak", "Friday slump"],
        "risks": ["Burnout risk high"],
        "observations": ["Good focus time"]
    },
    "weekly_summary": {
        "opening": "This week was busy.",
        "insights": ["Many meetings"],
        "suggestions": ["Take breaks"],
        "closing": "Have a good weekend."
    },
    "concepts_demonstrated": ["AI Agents", "PDF Generation"]
}

print("Starting PDF generation...")
try:
    pdf_bytes = generate_pdf_report(report_data, "Test Dataset")
    with open("test_report.pdf", "wb") as f:
        f.write(pdf_bytes)
    print("Full PDF generated successfully!")
    
    summary_pdf_bytes = generate_summary_pdf(report_data, "Test Dataset")
    with open("test_summary.pdf", "wb") as f:
        f.write(summary_pdf_bytes)
    print("Summary PDF generated successfully!")
    
except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
