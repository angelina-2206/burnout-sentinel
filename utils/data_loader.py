import pandas as pd
import tempfile
import os

def load_calendar_data(file_path_or_buffer):
    """Load calendar data from file path or uploaded buffer"""
    try:
        if isinstance(file_path_or_buffer, str):
            # Load from file path
            df = pd.read_csv(file_path_or_buffer)
        else:
            # Load from uploaded file buffer
            df = pd.read_csv(file_path_or_buffer)
        
        # Parse datetime columns
        df['start_time'] = pd.to_datetime(df['start_time'])
        df['end_time'] = pd.to_datetime(df['end_time'])
        
        return df
    except Exception as e:
        raise Exception(f"Error loading calendar data: {str(e)}")

def save_temp_csv(uploaded_file):
    """Save uploaded file to temporary location and return path"""
    try:
        # Create temporary file
        temp_file = tempfile.NamedTemporaryFile(delete=False, suffix='.csv')
        temp_file.write(uploaded_file.getvalue())
        temp_file.close()
        return temp_file.name
    except Exception as e:
        raise Exception(f"Error saving temporary file: {str(e)}")

def validate_calendar_data(df):
    """Validate that the calendar data has required columns"""
    required_columns = ['start_time', 'end_time', 'title', 'description', 'duration_minutes', 'is_work_hours']
    
    missing_columns = [col for col in required_columns if col not in df.columns]
    if missing_columns:
        raise ValueError(f"Missing required columns: {missing_columns}")
    
    # Check data types
    if not pd.api.types.is_datetime64_any_dtype(df['start_time']):
        raise ValueError("start_time column must be datetime")
    
    if not pd.api.types.is_datetime64_any_dtype(df['end_time']):
        raise ValueError("end_time column must be datetime")
    
    return True