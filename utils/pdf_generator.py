import pandas as pd
from fpdf import FPDF
from datetime import datetime
import json
from typing import Dict, Any


class PDFReportGenerator(FPDF):
    def __init__(self):
        super().__init__()
        self.set_auto_page_break(auto=True, margin=15)
        self.set_font("Arial", size=12)
        
    def header(self):
        self.set_font("Arial", "B", 16)
        self.cell(0, 10, "Burnout Sentinel Analysis Report", ln=True, align="C")
        self.ln(5)
        
    def footer(self):
        self.set_y(-15)
        self.set_font("Arial", "I", 8)
        self.cell(0, 10, f"Page {self.page_no()}", align="C")
        
    def add_title(self, title: str):
        self.set_font("Arial", "B", 14)
        self.cell(0, 10, title, ln=True)
        self.ln(5)
        
    def add_subtitle(self, subtitle: str):
        self.set_font("Arial", "B", 12)
        self.cell(0, 8, subtitle, ln=True)
        self.ln(3)
        
    def add_text(self, text: str):
        self.set_font("Arial", size=10)
        self.multi_cell(0, 6, text)
        self.ln(2)
        
    def add_list(self, items: list):
        self.set_font("Arial", size=10)
        for item in items:
            self.cell(5, 6, "•", align="L")
            self.multi_cell(0, 6, str(item))
        self.ln(2)
        
    def add_table(self, headers: list, data: list):
        self.set_font("Arial", "B", 10)
        col_width = self.w / (len(headers) + 1)
        
        # Header
        for header in headers:
            self.cell(col_width, 10, str(header), border=1, align="C")
        self.ln()
        
        # Data
        self.set_font("Arial", size=9)
        for row in data:
            for item in row:
                self.cell(col_width, 8, str(item), border=1, align="C")
            self.ln()
        self.ln(5)


def generate_pdf_report(report_data: Dict[str, Any], dataset_name: str) -> bytes:
    """Generate a PDF report from analysis data"""
    pdf = PDFReportGenerator()
    pdf.add_page()
    
    # Add timestamp and data source information
    timestamp = report_data.get("timestamp", datetime.now().isoformat())
    pdf.add_subtitle(f"Generated: {timestamp}")
    pdf.add_subtitle(f"Data Source: {dataset_name}")
    pdf.add_subtitle(f"Session ID: {report_data.get('session_id', 'N/A')}")
    
    # Add risk level
    risk_level = report_data.get("data_analysis", {}).get("overload_analysis", {}).get("risk_level", "Unknown")
    pdf.add_subtitle(f"Risk Level: {risk_level}")
    pdf.ln(5)
    
    # Add metrics table
    pdf.add_title("Workload Metrics")
    metrics = report_data.get("data_analysis", {}).get("metrics", {})
    if metrics:
        headers = ["Metric", "Value"]
        data = [[key.replace("_", " ").title(), str(value)] for key, value in metrics.items()]
        pdf.add_table(headers, data)
    
    # Add overload analysis
    pdf.add_title("Overload Analysis")
    overload_analysis = report_data.get("data_analysis", {}).get("overload_analysis", {})
    warnings = overload_analysis.get("warnings", [])
    if warnings:
        pdf.add_text("Warnings:")
        pdf.add_list(warnings)
    
    # Add AI Insights
    pdf.add_title("AI Insights")
    llm_insights = report_data.get("llm_insights", {})
    
    patterns = llm_insights.get("patterns", [])
    if patterns:
        pdf.add_subtitle("Patterns Detected:")
        pdf.add_list(patterns)
    
    risks = llm_insights.get("risks", [])
    if risks:
        pdf.add_subtitle("Identified Risks:")
        pdf.add_list(risks)
    
    observations = llm_insights.get("observations", [])
    if observations:
        pdf.add_subtitle("Observations:")
        pdf.add_list(observations)
    
    # Add Weekly Summary
    pdf.add_title("Weekly Summary")
    weekly_summary = report_data.get("weekly_summary", {})
    
    opening = weekly_summary.get("opening")
    if opening:
        pdf.add_text(opening)
    
    insights = weekly_summary.get("insights", [])
    if insights:
        pdf.add_subtitle("Key Insights:")
        pdf.add_list(insights)
    
    suggestions = weekly_summary.get("suggestions", [])
    if suggestions:
        pdf.add_subtitle("Actionable Suggestions:")
        pdf.add_list(suggestions)
    
    closing = weekly_summary.get("closing")
    if closing:
        pdf.add_text(closing)
    
    # Add concepts demonstrated
    pdf.add_title("Capstone Concepts Demonstrated")
    concepts = report_data.get("concepts_demonstrated", [])
    if concepts:
        pdf.add_list(concepts)
    
    # Return PDF as bytes
    return pdf.output(dest="S").encode('latin1')


def generate_summary_pdf(report_data: Dict[str, Any], dataset_name: str) -> bytes:
    """Generate a PDF summary from analysis data"""
    pdf = PDFReportGenerator()
    pdf.add_page()
    
    # Add title
    pdf.set_font("Arial", "B", 18)
    pdf.cell(0, 10, "Burnout Sentinel Summary Report", ln=True, align="C")
    pdf.ln(5)
    
    # Add timestamp and data source information
    timestamp = report_data.get("timestamp", datetime.now().isoformat())
    pdf.set_font("Arial", size=10)
    pdf.cell(0, 8, f"Generated: {timestamp}", ln=True)
    pdf.cell(0, 8, f"Data Source: {dataset_name}", ln=True)
    pdf.ln(5)
    
    # Add risk level
    risk_level = report_data.get("data_analysis", {}).get("overload_analysis", {}).get("risk_level", "Unknown")
    pdf.set_font("Arial", "B", 12)
    pdf.cell(0, 8, f"Risk Level: {risk_level}", ln=True)
    pdf.ln(5)
    
    # Add key metrics summary
    pdf.set_font("Arial", "B", 14)
    pdf.cell(0, 10, "Key Metrics", ln=True)
    pdf.ln(2)
    
    metrics = report_data.get("data_analysis", {}).get("metrics", {})
    if metrics:
        pdf.set_font("Arial", size=10)
        key_metrics = [
            ("Total Meetings", metrics.get("meeting_count", "N/A")),
            ("Meeting Hours", metrics.get("total_meeting_hours", "N/A")),
            ("Focus Time", f'{metrics.get("estimated_focus_time", "N/A")} hours'),
            ("Back-to-back Meetings", metrics.get("back_to_back_meetings", "N/A")),
            ("After-hours Work", metrics.get("after_hours_work", "N/A")),
            ("Fragmentation Index", metrics.get("fragmentation_index", "N/A")),
        ]
        
        for metric, value in key_metrics:
            pdf.cell(0, 6, f"{metric}: {value}", ln=True)
        pdf.ln(5)
    
    # Add overload analysis warnings
    pdf.set_font("Arial", "B", 14)
    pdf.cell(0, 10, "Overload Analysis", ln=True)
    pdf.ln(2)
    
    overload_analysis = report_data.get("data_analysis", {}).get("overload_analysis", {})
    warnings = overload_analysis.get("warnings", [])
    if warnings:
        pdf.set_font("Arial", size=10)
        pdf.cell(0, 6, "Warnings:", ln=True)
        for warning in warnings[:5]:  # Limit to top 5 warnings
            pdf.cell(5, 6, "•", align="L")
            pdf.multi_cell(0, 6, str(warning))
        pdf.ln(3)
    
    # Add AI Insights summary
    pdf.set_font("Arial", "B", 14)
    pdf.cell(0, 10, "AI Insights Summary", ln=True)
    pdf.ln(2)
    
    llm_insights = report_data.get("llm_insights", {})
    
    patterns = llm_insights.get("patterns", [])
    if patterns:
        pdf.set_font("Arial", "B", 12)
        pdf.cell(0, 8, "Patterns Detected:", ln=True)
        pdf.set_font("Arial", size=10)
        for pattern in patterns[:3]:  # Limit to top 3 patterns
            pdf.cell(5, 6, "•", align="L")
            pdf.multi_cell(0, 6, str(pattern))
        pdf.ln(3)
    
    risks = llm_insights.get("risks", [])
    if risks:
        pdf.set_font("Arial", "B", 12)
        pdf.cell(0, 8, "Identified Risks:", ln=True)
        pdf.set_font("Arial", size=10)
        for risk in risks[:3]:  # Limit to top 3 risks
            pdf.cell(5, 6, "•", align="L")
            pdf.multi_cell(0, 6, str(risk))
        pdf.ln(3)
    
    # Add Weekly Summary
    pdf.set_font("Arial", "B", 14)
    pdf.cell(0, 10, "Weekly Summary", ln=True)
    pdf.ln(2)
    
    weekly_summary = report_data.get("weekly_summary", {})
    
    opening = weekly_summary.get("opening")
    if opening:
        pdf.set_font("Arial", size=10)
        pdf.multi_cell(0, 6, opening)
        pdf.ln(3)
    
    insights = weekly_summary.get("insights", [])
    if insights:
        pdf.set_font("Arial", "B", 12)
        pdf.cell(0, 8, "Key Insights:", ln=True)
        pdf.set_font("Arial", size=10)
        for insight in insights[:3]:  # Limit to top 3 insights
            pdf.cell(5, 6, "•", align="L")
            pdf.multi_cell(0, 6, str(insight))
        pdf.ln(3)
    
    suggestions = weekly_summary.get("suggestions", [])
    if suggestions:
        pdf.set_font("Arial", "B", 12)
        pdf.cell(0, 8, "Actionable Suggestions:", ln=True)
        pdf.set_font("Arial", size=10)
        for suggestion in suggestions[:5]:  # Limit to top 5 suggestions
            pdf.cell(5, 6, "•", align="L")
            pdf.multi_cell(0, 6, str(suggestion))
        pdf.ln(3)
    
    closing = weekly_summary.get("closing")
    if closing:
        pdf.set_font("Arial", size=10)
        pdf.multi_cell(0, 6, closing)
    
    # Return PDF as bytes
    return pdf.output(dest="S").encode('latin1')


def export_report_to_pdf_and_json(report_data: Dict[str, Any], dataset_name: str) -> tuple:
    """Export report to both PDF and JSON formats"""
    # Generate full PDF
    pdf_bytes = generate_pdf_report(report_data, dataset_name)
    
    # Generate JSON
    json_str = json.dumps(report_data, indent=2, default=str)
    json_bytes = json_str.encode('utf-8')
    
    return pdf_bytes, json_bytes

def export_summary_to_pdf(report_data: Dict[str, Any], dataset_name: str) -> bytes:
    """Export summary report to PDF format"""
    # Generate summary PDF
    pdf_bytes = generate_summary_pdf(report_data, dataset_name)
    return pdf_bytes