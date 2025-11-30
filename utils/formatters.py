import json
from datetime import datetime, date
from typing import Dict, Any

def format_report_for_export(report):
    """Format report for JSON export"""
    # Create a copy to avoid modifying original
    formatted_report = report.copy()
    
    # Ensure all datetime objects are converted to strings
    formatted_report = convert_dates_to_strings(formatted_report)
    
    return formatted_report

def convert_dates_to_strings(obj):
    """Recursively convert date/datetime objects to ISO format strings"""
    if isinstance(obj, dict):
        return {str(k) if isinstance(k, (datetime, date)) else k: 
                convert_dates_to_strings(v) for k, v in obj.items()}
    elif isinstance(obj, list):
        return [convert_dates_to_strings(item) for item in obj]
    elif isinstance(obj, (datetime, date)):
        return obj.isoformat()
    else:
        return obj

def format_metrics_text(metrics):
    """Format metrics as readable text"""
    text = ""
    for key, value in metrics.items():
        # Convert camelCase to readable format
        readable_key = key.replace('_', ' ').title()
        text += f"{readable_key}: {value}\n"
    return text

def format_risk_level(risk_level):
    """Format risk level with appropriate emoji and color indicator"""
    if risk_level == 'High':
        return "🔴 High Risk"
    elif risk_level == 'Medium':
        return "🟡 Medium Risk"
    elif risk_level == 'Low':
        return "🟢 Low Risk"
    else:
        return f"⚪ {risk_level}"

def format_time_duration(minutes: int) -> str:
    """Format duration in minutes to human-readable string"""
    hours = minutes // 60
    mins = minutes % 60
    
    if hours > 0 and mins > 0:
        return f"{hours}h {mins}m"
    elif hours > 0:
        return f"{hours}h"
    else:
        return f"{mins}m"

def format_percentage(value: float, total: float) -> str:
    """Format a value as a percentage of total"""
    if total == 0:
        return "0%"
    return f"{(value / total * 100):.1f}%"

def format_date_range(start_date: str, end_date: str) -> str:
    """Format date range for display"""
    try:
        start = datetime.fromisoformat(start_date.split('T')[0])
        end = datetime.fromisoformat(end_date.split('T')[0])
        return f"{start.strftime('%b %d')} - {end.strftime('%b %d, %Y')}"
    except:
        return f"{start_date} - {end_date}"