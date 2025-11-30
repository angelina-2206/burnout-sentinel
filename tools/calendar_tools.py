import pandas as pd
import numpy as np
from datetime import datetime, timedelta, date
from typing import Dict, List, Any

class CalendarAnalysisTools:
    def __init__(self):
        self.work_start_hour = 9
        self.work_end_hour = 17
        
    def load_calendar_data(self, file_path: str) -> pd.DataFrame:
        """Load and preprocess calendar data"""
        try:
            df = pd.read_csv(file_path)
            df['start_time'] = pd.to_datetime(df['start_time'])
            df['end_time'] = pd.to_datetime(df['end_time'])
            return df
        except Exception as e:
            print(f"❌ Error loading calendar data: {e}")
            raise
    
    def calculate_basic_metrics(self, df: pd.DataFrame) -> Dict[str, Any]:
        """Calculate basic workload metrics"""
        try:
            total_meeting_hours = df['duration_minutes'].sum() / 60
            
            # Back-to-back meetings (less than 30 min gap)
            df_sorted = df.sort_values('start_time')
            df_sorted['time_gap'] = df_sorted['start_time'].shift(-1) - df_sorted['end_time']
            back_to_back = (df_sorted['time_gap'] < timedelta(minutes=30)).sum()
            
            # After-hours work
            after_hours = len(df[~df['is_work_hours']])
            
            # Focus time calculation (assuming 8-hour workday)
            total_work_hours = 8 * 5  # 5 days week
            focus_time = total_work_hours - total_meeting_hours
            
            # Fragmentation index (number of distinct blocks)
            fragmentation = len(df)
            
            return {
                'total_meeting_hours': round(total_meeting_hours, 2),
                'back_to_back_meetings': int(back_to_back),
                'after_hours_work': int(after_hours),  # Ensure integer
                'estimated_focus_time': round(max(0, focus_time), 2),
                'fragmentation_index': int(fragmentation),  # Ensure integer
                'meeting_count': int(len(df))  # Ensure integer
            }
        except Exception as e:
            print(f"❌ Error calculating metrics: {e}")
            return {
                'total_meeting_hours': 0,
                'back_to_back_meetings': 0,
                'after_hours_work': 0,
                'estimated_focus_time': 0,
                'fragmentation_index': 0,
                'meeting_count': 0
            }
    
    def detect_overload_patterns(self, metrics: Dict[str, Any]) -> Dict[str, Any]:
        """Detect potential overload patterns"""
        try:
            warnings = []
            
            if metrics['total_meeting_hours'] > 20:
                warnings.append("High meeting load (>20 hours)")
            
            if metrics['back_to_back_meetings'] > 3:
                warnings.append("Excessive back-to-back meetings")
            
            if metrics['estimated_focus_time'] < 10:
                warnings.append("Low focus time (<10 hours)")
            
            if metrics['after_hours_work'] > 2:
                warnings.append("Significant after-hours work")
            
            overload_score = len(warnings)
            
            risk_level = 'High' if overload_score >= 3 else 'Medium' if overload_score >= 2 else 'Low'
            
            return {
                'warnings': warnings,
                'overload_score': int(overload_score),  # Ensure integer
                'risk_level': risk_level
            }
        except Exception as e:
            print(f"❌ Error detecting overload patterns: {e}")
            return {
                'warnings': [],
                'overload_score': 0,
                'risk_level': 'Low'
            }
    
    def _convert_dates_to_strings(self, obj):
        """Recursively convert date objects to strings in dictionaries and lists"""
        if isinstance(obj, dict):
            # Convert all keys to strings and process values
            converted_dict = {}
            for key, value in obj.items():
                # Convert key to string if it's a date
                str_key = str(key) if isinstance(key, (date, datetime, pd.Timestamp)) else key
                # Process value recursively
                converted_dict[str_key] = self._convert_dates_to_strings(value)
            return converted_dict
        elif isinstance(obj, list):
            return [self._convert_dates_to_strings(item) for item in obj]
        elif isinstance(obj, (date, datetime, pd.Timestamp)):
            return obj.isoformat()
        else:
            return obj
    
    def generate_weekly_summary_data(self, df: pd.DataFrame) -> Dict[str, Any]:
        """Generate structured data for weekly summary"""
        try:
            metrics = self.calculate_basic_metrics(df)
            overload = self.detect_overload_patterns(metrics)
            
            # Daily breakdown - convert dates to strings immediately
            df['date'] = df['start_time'].dt.date
            daily_breakdown = {}
            for date_obj, count in df.groupby('date').size().items():
                # Convert date object to string key
                daily_breakdown[str(date_obj)] = int(count)
            
            # Create the result dictionary
            result = {
                'metrics': metrics,
                'overload_analysis': overload,
                'daily_breakdown': daily_breakdown,
                'analysis_date': datetime.now().isoformat()  # Use ISO format for consistency
            }
            
            # Apply date conversion to entire result to catch any nested date objects
            result = self._convert_dates_to_strings(result)
            
            return result
        except Exception as e:
            print(f"❌ Error generating weekly summary: {e}")
            # Return a safe, serializable structure
            return {
                'metrics': {
                    'total_meeting_hours': 0,
                    'back_to_back_meetings': 0,
                    'after_hours_work': 0,
                    'estimated_focus_time': 0,
                    'fragmentation_index': 0,
                    'meeting_count': 0
                },
                'overload_analysis': {
                    'warnings': [],
                    'overload_score': 0,
                    'risk_level': 'Low'
                },
                'daily_breakdown': {},
                'analysis_date': datetime.now().isoformat()
            }
    
    def get_weekly_trends(self, df: pd.DataFrame) -> Dict[str, Any]:
        """Calculate weekly trends and patterns"""
        try:
            df['day_of_week'] = df['start_time'].dt.day_name()
            df['hour'] = df['start_time'].dt.hour
            
            # Meetings by day of week
            day_pattern = df.groupby('day_of_week').size().to_dict()
            
            # Peak hours
            hour_pattern = df.groupby('hour').size().to_dict()
            
            # Convert to serializable format
            trends = {
                'day_pattern': {str(k): int(v) for k, v in day_pattern.items()},
                'hour_pattern': {str(k): int(v) for k, v in hour_pattern.items()},
                'busiest_day': max(day_pattern, key=day_pattern.get) if day_pattern else 'None',
                'peak_hour': max(hour_pattern, key=hour_pattern.get) if hour_pattern else 'None'
            }
            
            return self._convert_dates_to_strings(trends)
        except Exception as e:
            print(f"❌ Error calculating weekly trends: {e}")
            return {
                'day_pattern': {},
                'hour_pattern': {},
                'busiest_day': 'None',
                'peak_hour': 'None'
            }