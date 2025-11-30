import streamlit as st
import json
from typing import Any, Optional, Dict

def use_local_storage(key: str, default_value: Any = None) -> tuple:
    """
    Hook for managing local storage (simulated with session state)
    """
    # Initialize the storage key if it doesn't exist
    if f"localStorage_{key}" not in st.session_state:
        st.session_state[f"localStorage_{key}"] = default_value
    
    def set_value(value: Any):
        """Set the value in storage"""
        st.session_state[f"localStorage_{key}"] = value
    
    def get_value():
        """Get the value from storage"""
        return st.session_state[f"localStorage_{key}"]
    
    def remove_value():
        """Remove the value from storage"""
        if f"localStorage_{key}" in st.session_state:
            del st.session_state[f"localStorage_{key}"]
    
    return (
        st.session_state[f"localStorage_{key}"],
        set_value,
        remove_value
    )

def use_session_history() -> Dict[str, Any]:
    """
    Hook for managing session history
    """
    # Initialize session history
    if 'session_history' not in st.session_state:
        st.session_state.session_history = []
    
    def add_to_history(session_data: Dict[str, Any]):
        """Add a session to history"""
        st.session_state.session_history.append(session_data)
        # Keep only the last 50 sessions
        if len(st.session_state.session_history) > 50:
            st.session_state.session_history = st.session_state.session_history[-50:]
    
    def get_history():
        """Get session history"""
        return st.session_state.session_history
    
    def clear_history():
        """Clear session history"""
        st.session_state.session_history = []
    
    return {
        "history": get_history(),
        "add_to_history": add_to_history,
        "clear_history": clear_history
    }