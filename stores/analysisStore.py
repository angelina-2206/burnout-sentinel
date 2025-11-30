import streamlit as st
from typing import Dict, Any, List, Optional
from dataclasses import dataclass
from datetime import datetime

@dataclass
class AnalysisResult:
    session_id: str
    timestamp: str
    data_analysis: Dict[str, Any]
    llm_insights: Dict[str, Any]
    weekly_summary: Dict[str, Any]

@dataclass
class Session:
    id: str
    timestamp: str
    dataset: str
    result: Optional[AnalysisResult] = None

class AnalysisStore:
    """
    Store for managing analysis state and session history
    """
    
    def __init__(self):
        # Initialize session state if not already done
        if 'analysis_store' not in st.session_state:
            st.session_state.analysis_store = {
                'current_result': None,
                'session_history': [],
                'is_loading': False,
                'error': None
            }
    
    def set_current_result(self, result: AnalysisResult):
        """Set the current analysis result"""
        st.session_state.analysis_store['current_result'] = result
    
    def get_current_result(self) -> Optional[AnalysisResult]:
        """Get the current analysis result"""
        return st.session_state.analysis_store['current_result']
    
    def set_loading(self, is_loading: bool):
        """Set loading state"""
        st.session_state.analysis_store['is_loading'] = is_loading
    
    def is_loading(self) -> bool:
        """Get loading state"""
        return st.session_state.analysis_store['is_loading']
    
    def set_error(self, error: Optional[str]):
        """Set error state"""
        st.session_state.analysis_store['error'] = error
    
    def get_error(self) -> Optional[str]:
        """Get error state"""
        return st.session_state.analysis_store['error']
    
    def add_to_history(self, session: Session):
        """Add a session to history"""
        st.session_state.analysis_store['session_history'].append(session)
        # Keep only the last 50 sessions
        if len(st.session_state.analysis_store['session_history']) > 50:
            st.session_state.analysis_store['session_history'] = \
                st.session_state.analysis_store['session_history'][-50:]
    
    def get_history(self) -> List[Session]:
        """Get session history"""
        return st.session_state.analysis_store['session_history']
    
    def clear_history(self):
        """Clear session history"""
        st.session_state.analysis_store['session_history'] = []

# Global instance
analysis_store = AnalysisStore()