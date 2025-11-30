import uuid
from datetime import datetime
from typing import Dict, Any, Optional

class InMemorySessionService:
    def __init__(self):
        self.sessions: Dict[str, Dict[str, Any]] = {}
    
    def create_session(self, user_id: str) -> str:
        session_id = str(uuid.uuid4())
        self.sessions[session_id] = {
            'user_id': user_id,
            'created_at': datetime.now(),
            'metrics_history': [],
            'summaries': [],
            'context': {}
        }
        return session_id
    
    def get_session(self, session_id: str) -> Optional[Dict[str, Any]]:
        return self.sessions.get(session_id)
    
    def update_session(self, session_id: str, updates: Dict[str, Any]):
        if session_id in self.sessions:
            self.sessions[session_id].update(updates)
    
    def add_metrics_to_history(self, session_id: str, metrics: Dict[str, Any]):
        if session_id in self.sessions:
            self.sessions[session_id]['metrics_history'].append({
                'timestamp': datetime.now(),
                'metrics': metrics
            })
    
    def add_summary(self, session_id: str, summary: str):
        if session_id in self.sessions:
            self.sessions[session_id]['summaries'].append({
                'timestamp': datetime.now(),
                'summary': summary
            })

class SessionManager:
    def __init__(self):
        self.session_service = InMemorySessionService()
    
    def initialize_user_session(self, user_id: str) -> str:
        return self.session_service.create_session(user_id)