import streamlit as st
import pandas as pd
from typing import Dict, Any, Optional

def use_charts(data: pd.DataFrame) -> Dict[str, Any]:
    """
    Hook for managing chart data and configurations
    """
    # Initialize state for chart preferences
    if 'chart_preferences' not in st.session_state:
        st.session_state.chart_preferences = {
            "date_range": "last_30_days",
            "meeting_types": "all",
            "risk_levels": "all"
        }
    
    def update_preferences(**kwargs):
        """Update chart preferences"""
        for key, value in kwargs.items():
            if key in st.session_state.chart_preferences:
                st.session_state.chart_preferences[key] = value
    
    def get_filtered_data() -> pd.DataFrame:
        """Get filtered data based on current preferences"""
        filtered_data = data.copy()
        
        # Apply date range filter
        if st.session_state.chart_preferences["date_range"] == "last_7_days":
            cutoff_date = pd.Timestamp.now() - pd.Timedelta(days=7)
            filtered_data = filtered_data[filtered_data['start_time'] >= cutoff_date]
        elif st.session_state.chart_preferences["date_range"] == "last_quarter":
            cutoff_date = pd.Timestamp.now() - pd.Timedelta(days=90)
            filtered_data = filtered_data[filtered_data['start_time'] >= cutoff_date]
        
        # In a real implementation, we would also filter by meeting types and risk levels
        # This would require additional data columns
        
        return filtered_data
    
    return {
        "preferences": st.session_state.chart_preferences,
        "update_preferences": update_preferences,
        "filtered_data": get_filtered_data()
    }