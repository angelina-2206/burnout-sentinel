import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from visualizations import (
    create_meeting_distribution_heatmap,
    create_daily_meeting_chart,
    create_meeting_duration_distribution,
    create_after_hours_analysis,
    create_weekly_trends
)

def render_professional_charts(df, daily_breakdown):
    """Render professional charts in a 2-column layout"""
    st.markdown("## 📈 Detailed Analytics")
    
    # First row: Meeting distribution and weekly workload
    col1, col2 = st.columns(2)
    
    with col1:
        st.markdown("""
        <div class="chart-container">
            <h3 class="chart-title">📅 Meeting Distribution</h3>
        """, unsafe_allow_html=True)
        st.plotly_chart(create_meeting_distribution_heatmap(df), use_container_width=True)
        st.markdown("</div>", unsafe_allow_html=True)
    
    with col2:
        st.markdown("""
        <div class="chart-container">
            <h3 class="chart-title">📆 Weekly Workload</h3>
        """, unsafe_allow_html=True)
        st.plotly_chart(create_weekly_trends(df), use_container_width=True)
        st.markdown("</div>", unsafe_allow_html=True)
    
    # Second row: Meeting types and time analysis
    col3, col4 = st.columns(2)
    
    with col3:
        st.markdown("""
        <div class="chart-container">
            <h3 class="chart-title">⏱️ Meeting Duration Analysis</h3>
        """, unsafe_allow_html=True)
        st.plotly_chart(create_meeting_duration_distribution(df), use_container_width=True)
        st.markdown("</div>", unsafe_allow_html=True)
    
    with col4:
        st.markdown("""
        <div class="chart-container">
            <h3 class="chart-title">🌙 After-hours Work Analysis</h3>
        """, unsafe_allow_html=True)
        after_hours_fig = create_after_hours_analysis(df)
        if after_hours_fig:
            st.plotly_chart(after_hours_fig, use_container_width=True)
        else:
            st.info("No after-hours work detected")
        st.markdown("</div>", unsafe_allow_html=True)
    
    # Daily trends
    st.markdown("""
    <div class="chart-container">
        <h3 class="chart-title">📊 Daily Meeting Trends</h3>
    """, unsafe_allow_html=True)
    daily_fig = create_daily_meeting_chart(daily_breakdown)
    if daily_fig:
        st.plotly_chart(daily_fig, use_container_width=True)
    else:
        st.info("No daily breakdown data available")
    st.markdown("</div>", unsafe_allow_html=True)