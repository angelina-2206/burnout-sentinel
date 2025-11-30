from typing import Dict, List, Tuple

# Color palette constants
COLORS = {
    "primary": {
        "navy": "#1e3a8a",
        "slate": "#0f172a",
        "teal": "#0d9488",
        "amber": "#d97706"
    },
    "semantic": {
        "success": "#10b981",
        "warning": "#f59e0b",
        "danger": "#ef4444",
        "info": "#3b82f6"
    },
    "neutral": {
        "50": "#f8fafc",
        "100": "#f1f5f9",
        "800": "#1e293b",
        "900": "#0f172a"
    }
}

# Typography scale
TYPOGRAPHY = {
    "xs": "0.75rem",      # 12px
    "sm": "0.875rem",     # 14px
    "base": "1rem",       # 16px
    "lg": "1.125rem",     # 18px
    "xl": "1.25rem",      # 20px
    "2xl": "1.5rem",      # 24px
    "3xl": "1.875rem"     # 30px
}

# Spacing scale (8px grid)
SPACING = {
    "1": "0.25rem",       # 4px
    "2": "0.5rem",        # 8px
    "4": "1rem",          # 16px
    "6": "1.5rem",        # 24px
    "8": "2rem",          # 32px
    "12": "3rem"          # 48px
}

# Shadows
SHADOWS = {
    "sm": "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    "md": "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    "lg": "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    "xl": "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
}

# Transitions
TRANSITIONS = {
    "fast": "150ms cubic-bezier(0.4, 0, 0.2, 1)",
    "normal": "300ms cubic-bezier(0.4, 0, 0.2, 1)"
}

# Dataset options
DATASET_OPTIONS = [
    ("sample", "Sample Data"),
    ("october_2025", "October 2025 Data"),
    ("upload", "Upload CSV")
]

# Date range options
DATE_RANGE_OPTIONS = [
    ("last_7_days", "Last 7 Days"),
    ("last_30_days", "Last 30 Days"),
    ("last_quarter", "Last Quarter")
]

# Meeting type options
MEETING_TYPE_OPTIONS = [
    ("all", "All Types"),
    ("internal", "Internal"),
    ("external", "External")
]

# Risk level options
RISK_LEVEL_OPTIONS = [
    ("all", "All Risks"),
    ("high", "High"),
    ("medium", "Medium"),
    ("low", "Low")
]

# Export format options
EXPORT_FORMATS = [
    ("json", "JSON"),
    ("csv", "CSV"),
    ("pdf", "PDF")
]

# Priority levels
PRIORITY_LEVELS = {
    "high": {"color": COLORS["semantic"]["danger"], "label": "High Priority"},
    "medium": {"color": COLORS["semantic"]["warning"], "label": "Medium Priority"},
    "low": {"color": COLORS["semantic"]["success"], "label": "Low Priority"}
}