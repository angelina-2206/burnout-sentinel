from typing import Dict, Any, List, Optional
from dataclasses import dataclass
from datetime import datetime

@dataclass
class Metrics:
    total_meeting_hours: float
    back_to_back_meetings: int
    after_hours_work: int
    estimated_focus_time: float
    fragmentation_index: int
    meeting_count: int

@dataclass
class OverloadAnalysis:
    warnings: List[str]
    overload_score: int
    risk_level: str

@dataclass
class DataAnalysis:
    metrics: Metrics
    overload_analysis: OverloadAnalysis
    daily_breakdown: Dict[str, int]
    analysis_date: str

@dataclass
class LLMInsights:
    patterns: List[str]
    risks: List[str]
    observations: List[str]

@dataclass
class WeeklySummary:
    opening: str
    insights: List[str]
    suggestions: List[str]
    closing: str

@dataclass
class AnalysisResult:
    session_id: str
    timestamp: str
    data_analysis: DataAnalysis
    llm_insights: LLMInsights
    weekly_summary: WeeklySummary
    concepts_demonstrated: List[str]

@dataclass
class Session:
    id: str
    timestamp: str
    dataset: str
    result: Optional[AnalysisResult] = None

@dataclass
class FilterOptions:
    date_range: str
    meeting_types: str
    risk_levels: str