import streamlit as st

def render_executive_overview(metrics, overload_analysis):
    """Render the executive overview dashboard"""
    st.markdown("## 📊 Executive Overview")
    
    # Key metrics in a 3-column grid
    col1, col2, col3 = st.columns(3)
    
    with col1:
        # Risk metric card
        risk_level = overload_analysis['risk_level']
        risk_class = risk_level.lower()
        st.markdown(f"""
        <div class="risk-card {risk_class}">
            <h3 class="risk-title">🚨 Burnout Risk</h3>
            <p class="risk-value {risk_class}">{risk_level}</p>
        </div>
        """, unsafe_allow_html=True)
    
    with col2:
        # Meeting load card
        st.markdown(f"""
        <div class="metric-card">
            <h3>📅 Meeting Load</h3>
            <p class="metric-value">{metrics['meeting_count']}</p>
            <p class="metric-description">{metrics['total_meeting_hours']} hours</p>
        </div>
        """, unsafe_allow_html=True)
    
    with col3:
        # Focus time card
        st.markdown(f"""
        <div class="metric-card">
            <h3>🎯 Focus Time</h3>
            <p class="metric-value">{metrics['estimated_focus_time']}h</p>
            <p class="metric-description">Available for deep work</p>
        </div>
        """, unsafe_allow_html=True)
    
    # Quick insights section
    st.markdown("## 🔍 Quick Insights")
    quick_insights = []
    
    if metrics['after_hours_work'] > 0:
        quick_insights.append(f"🌙 {metrics['after_hours_work']} after-hours sessions detected")
    
    if metrics['back_to_back_meetings'] > 0:
        quick_insights.append(f"🔗 {metrics['back_to_back_meetings']} back-to-back meeting blocks")
    
    # Add more insights based on the data
    if quick_insights:
        st.markdown("### Key Observations")
        for insight in quick_insights:
            st.markdown(f"- {insight}")
    else:
        st.info("No significant workload patterns detected")

def render_detailed_metrics(metrics, overload_analysis):
    """Render detailed metrics with progress bars"""
    st.markdown("## 📈 Detailed Metrics")
    
    # Meeting hours progress
    st.markdown("### Meeting Hours Analysis")
    meeting_percentage = min(100, (metrics['total_meeting_hours'] / 40) * 100)
    risk_level = "high" if meeting_percentage > 75 else "medium" if meeting_percentage > 50 else "low"
    
    st.markdown(f"""
    <div class="progress-container">
        <p class="progress-title">Meeting Hours: {metrics['total_meeting_hours']}h / 40h</p>
        <div class="progress-bar-container">
            <div class="progress-bar {risk_level}" style="width: {meeting_percentage}%"></div>
        </div>
        <p class="progress-info">Threshold for high risk: 40 hours per week</p>
    </div>
    """, unsafe_allow_html=True)
    
    # After-hours work progress
    st.markdown("### After-hours Work Analysis")
    after_hours_percentage = min(100, (metrics['after_hours_work'] / 5) * 100) if metrics['after_hours_work'] <= 5 else 100
    after_hours_risk = "high" if metrics['after_hours_work'] > 3 else "medium" if metrics['after_hours_work'] > 1 else "low"
    
    st.markdown(f"""
    <div class="progress-container">
        <p class="progress-title">After-hours Sessions: {metrics['after_hours_work']} / 5</p>
        <div class="progress-bar-container">
            <div class="progress-bar {after_hours_risk}" style="width: {after_hours_percentage}%"></div>
        </div>
        <p class="progress-info">Threshold for high risk: 5 sessions per week</p>
    </div>
    """, unsafe_allow_html=True)
    
    # Back-to-back meetings
    st.markdown("### Meeting Patterns")
    back_to_back_percentage = min(100, (metrics['back_to_back_meetings'] / 5) * 100) if metrics['back_to_back_meetings'] <= 5 else 100
    btb_risk = "high" if metrics['back_to_back_meetings'] > 3 else "medium" if metrics['back_to_back_meetings'] > 1 else "low"
    
    st.markdown(f"""
    <div class="progress-container">
        <p class="progress-title">Back-to-back Meetings: {metrics['back_to_back_meetings']} / 5</p>
        <div class="progress-bar-container">
            <div class="progress-bar {btb_risk}" style="width: {back_to_back_percentage}%"></div>
        </div>
        <p class="progress-info">Threshold for high risk: 5 instances per week</p>
    </div>
    """, unsafe_allow_html=True)

def render_warnings(overload_analysis):
    """Render overload warnings"""
    if overload_analysis['warnings']:
        st.markdown("## ⚠️ Overload Warnings")
        for warning in overload_analysis['warnings']:
            st.warning(f"**{warning}**")