import streamlit as st
from typing import Dict, Any
from enum import Enum

class ViewMode(Enum):
    OVERVIEW = "overview"
    ANALYTICS = "analytics"
    INSIGHTS = "insights"
    HISTORY = "history"
    SETTINGS = "settings"

class UIStore:
    """
    Store for managing UI state
    """
    
    def __init__(self):
        # Initialize session state if not already done
        if 'ui_store' not in st.session_state:
            st.session_state.ui_store = {
                'current_view': ViewMode.OVERVIEW.value,
                'sidebar_expanded': True,
                'notifications': [],
                'theme': 'light',
                'preferences': {
                    'date_range': 'last_30_days',
                    'meeting_types': 'all',
                    'risk_levels': 'all'
                }
            }
    
    def set_current_view(self, view: ViewMode):
        """Set the current view"""
        st.session_state.ui_store['current_view'] = view.value
    
    def get_current_view(self) -> str:
        """Get the current view"""
        return st.session_state.ui_store['current_view']
    
    def set_sidebar_expanded(self, expanded: bool):
        """Set sidebar expanded state"""
        st.session_state.ui_store['sidebar_expanded'] = expanded
    
    def is_sidebar_expanded(self) -> bool:
        """Get sidebar expanded state"""
        return st.session_state.ui_store['sidebar_expanded']
    
    def add_notification(self, message: str, type: str = "info"):
        """Add a notification"""
        notification = {
            "id": len(st.session_state.ui_store['notifications']) + 1,
            "message": message,
            "type": type,
            "timestamp": st.session_state.get('last_notification_time', 0) + 1
        }
        st.session_state.ui_store['notifications'].append(notification)
    
    def get_notifications(self) -> list:
        """Get all notifications"""
        return st.session_state.ui_store['notifications']
    
    def clear_notifications(self):
        """Clear all notifications"""
        st.session_state.ui_store['notifications'] = []
    
    def set_theme(self, theme: str):
        """Set the current theme"""
        st.session_state.ui_store['theme'] = theme
    
    def get_theme(self) -> str:
        """Get the current theme"""
        return st.session_state.ui_store['theme']
    
    def update_preferences(self, **kwargs):
        """Update user preferences"""
        for key, value in kwargs.items():
            if key in st.session_state.ui_store['preferences']:
                st.session_state.ui_store['preferences'][key] = value
    
    def get_preferences(self) -> Dict[str, Any]:
        """Get user preferences"""
        return st.session_state.ui_store['preferences']

# Global instance
ui_store = UIStore()