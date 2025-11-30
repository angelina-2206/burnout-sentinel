import streamlit as st
import pandas as pd
import json
import os

# Import our components
from components.header import render_header
from components.sidebar import render_sidebar
from components.hero_metrics import render_hero_metrics, render_quick_insights
from components.charts import render_professional_charts
from components.insights import render_priority_insights, render_weekly_summary_professional, render_feedback_section
from components.filter_controls import render_filter_controls

# Import our utilities
from utils.data_loader import load_calendar_data, save_temp_csv, validate_calendar_data
from utils.formatters import format_report_for_export
from utils.pdf_generator import export_report_to_pdf_and_json, export_summary_to_pdf
from utils.constants import DATASET_OPTIONS, DATE_RANGE_OPTIONS, MEETING_TYPE_OPTIONS, RISK_LEVEL_OPTIONS

# Import our hooks
from hooks.useAnalysis import use_analysis
from hooks.useCharts import use_charts
from hooks.useLocalStorage import use_session_history

# Import our stores
from stores.analysisStore import analysis_store
from stores.uiStore import ui_store

# Import main application logic
from main import CognitiveLoadBalancer

# Configure page
st.set_page_config(
    page_title="Burnout Sentinel", 
    page_icon="🧠", 
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS
with open("assets/professional-dashboard.css") as f:
    st.markdown(f"<style>{f.read()}</style>", unsafe_allow_html=True)

def main():
    # Render header
    render_header()
    
    # Render sidebar and get user selections
    dataset_choice, uploaded_file, run_analysis = render_sidebar()
    
    # Handle analysis when button is clicked
    if run_analysis:
        with st.spinner("🧠 Analyzing workload patterns..."):
            try:
                # Initialize the cognitive load balancer
                sentinel = CognitiveLoadBalancer()
                
                # Determine data source
                temp_file_path = None
                if dataset_choice == "Sample Data":
                    data_file = "data/sample_data.csv"
                    user_id = "web_user_sample"
                elif dataset_choice == "October 2025 Data":
                    data_file = "data/burnout_sentinel_october_2025.csv"
                    user_id = "web_user_oct2025"
                else:  # Upload CSV
                    if uploaded_file is None:
                        st.error("Please upload a CSV file")
                        return
                    # Save uploaded file temporarily
                    temp_file_path = save_temp_csv(uploaded_file)
                    data_file = temp_file_path
                    user_id = "web_user_upload"
                
                # Run analysis
                report = sentinel.run_analysis_pipeline(user_id, data_file)
                
                # Load data for visualizations
                df = load_calendar_data(data_file)
                
                # Display results in tabs
                display_results_enhanced(report, df, data_file)
                
                # Clean up temporary file if it was created
                if dataset_choice == "Upload CSV" and temp_file_path:
                    try:
                        os.unlink(temp_file_path)
                    except:
                        pass
                        
            except Exception as e:
                st.error(f"❌ Error during analysis: {str(e)}")
                st.info("Please check your data file format and try again.")

def display_results_enhanced(report, df, data_file):
    """Display enhanced analysis results in a professional dashboard"""
    # Create tabs for different sections
    tab1, tab2, tab3, tab4 = st.tabs([
        "📊 Overview Dashboard", 
        "📈 Analytics Deep Dive", 
        "💡 AI Insights", 
        "🛠️ Technical Details"
    ])
    
    with tab1:
        # Overview Dashboard
        st.markdown("# 📊 Overview Dashboard")
        
        # Hero metrics
        metrics = report['data_analysis']['metrics']
        overload_analysis = report['data_analysis']['overload_analysis']
        
        render_hero_metrics(metrics, overload_analysis)
        
        # Two column layout
        col1, col2 = st.columns(2)
        
        with col1:
            st.markdown("""
            <div class="chart-container">
                <div class="chart-header">
                    <h3 class="chart-title">Workload Timeline</h3>
                </div>
            """, unsafe_allow_html=True)
            # Placeholder for timeline chart
            st.info("Workload timeline visualization would appear here")
            st.markdown("</div>", unsafe_allow_html=True)
        
        with col2:
            render_quick_insights(metrics)
        
        # Recent analysis section
        st.markdown("## Recent Analysis")
        st.info("Recent analysis cards would appear here")
        
        # Download buttons for full report
        st.markdown("---")
        formatted_report = format_report_for_export(report)
        
        # Determine dataset name for file naming
        if "october" in data_file.lower():
            dataset_name = "October 2025 Data"
        elif "sample" in data_file.lower():
            dataset_name = "Sample Data"
        else:
            dataset_name = "Uploaded CSV Data"
        
        # Generate PDF and JSON exports
        pdf_bytes, json_bytes = export_report_to_pdf_and_json(formatted_report, dataset_name)
        
        # Create columns for download buttons
        col1, col2 = st.columns(2)
        
        with col1:
            st.download_button(
                label="📄 Download PDF Report",
                data=pdf_bytes,
                file_name=f"burnout_analysis_report_{dataset_name.lower().replace(' ', '_')}.pdf",
                mime="application/pdf",
                use_container_width=True
            )
        
        with col2:
            st.download_button(
                label="📥 Download JSON Report",
                data=json_bytes,
                file_name=f"burnout_analysis_report_{dataset_name.lower().replace(' ', '_')}.json",
                mime="application/json",
                use_container_width=True
            )
    
    with tab2:
        # Analytics Deep Dive
        st.markdown("# 📈 Analytics Deep Dive")
        
        # Filter controls
        render_filter_controls()
        
        # Professional charts and visualizations
        daily_breakdown = report['data_analysis'].get('daily_breakdown', {})
        render_professional_charts(df, daily_breakdown)
    
    with tab3:
        # AI Insights & Recommendations
        st.markdown("# 💡 AI Insights & Recommendations")
        
        # Insights overview
        st.info(f"Based on {metrics['meeting_count']} meetings across the analysis period")
        
        # Professional AI insights and recommendations
        llm_insights = report['llm_insights']
        render_priority_insights(llm_insights)
        
        # Weekly summary
        weekly_summary = report['weekly_summary']
        render_weekly_summary_professional(weekly_summary)
        
        # Feedback section
        render_feedback_section()
        
        # Add summary PDF export button
        st.markdown("---")
        st.markdown("## 📤 Export Summary Report")
        formatted_report = format_report_for_export(report)
        
        # Determine dataset name for file naming
        if "october" in data_file.lower():
            dataset_name = "October 2025 Data"
        elif "sample" in data_file.lower():
            dataset_name = "Sample Data"
        else:
            dataset_name = "Uploaded CSV Data"
        
        # Generate summary PDF
        summary_pdf_bytes = export_summary_to_pdf(formatted_report, dataset_name)
        
        st.download_button(
            label="📄 Download Summary PDF",
            data=summary_pdf_bytes,
            file_name=f"burnout_summary_report_{dataset_name.lower().replace(' ', '_')}.pdf",
            mime="application/pdf",
            use_container_width=True
        )
    
    with tab4:
        # Technical details
        st.markdown("# ⚙️ Technical Implementation")
        
        # Concepts demonstrated
        st.markdown("## 🧠 Capstone Concepts Demonstrated")
        for concept in report['concepts_demonstrated']:
            st.markdown(f"✅ {concept}")
        
        # Session information
        st.markdown("## 🔐 Session Information")
        st.code(f"Session ID: {report['session_id']}")
        st.code(f"Analysis Timestamp: {report['timestamp']}")
        
        # Raw data preview
        st.markdown("## 📄 Data Preview")
        st.dataframe(df.head(10))
        
        # Raw report
        st.markdown("## 📊 Raw Analysis Report")
        with st.expander("View Full JSON Report"):
            st.json(report)

if __name__ == "__main__":
    main()