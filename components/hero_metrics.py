import streamlit as st

def render_hero_metrics(metrics, overload_analysis):
    """Render the hero metrics grid as specified in the design"""
    st.markdown("## Hero Metrics")
    
    # Calculate efficiency metric (focus time / total work time)
    total_work_hours = metrics['total_meeting_hours'] + metrics['estimated_focus_time']
    efficiency = (metrics['estimated_focus_time'] / total_work_hours * 100) if total_work_hours > 0 else 0
    
    # Risk level mapping
    risk_level = overload_analysis['risk_level']
    if risk_level == 'High':
        risk_class = 'danger'
    elif risk_level == 'Medium':
        risk_class = 'warning'
    else:
        risk_class = 'success'
    
    # Hero metrics grid
    col1, col2, col3, col4 = st.columns(4)
    
    with col1:
        st.markdown(f"""
        <div class="metric-card-hero">
            <div class="metric-icon">🚨</div>
            <h3 class="metric-title">Risk Level</h3>
            <p class="metric-value {risk_class}">{risk_level}</p>
            <p class="metric-subtitle">Burnout risk assessment</p>
        </div>
        """, unsafe_allow_html=True)
    
    with col2:
        st.markdown(f"""
        <div class="metric-card-hero">
            <div class="metric-icon">📅</div>
            <h3 class="metric-title">Meetings</h3>
            <p class="metric-value">{metrics['meeting_count']}</p>
            <p class="metric-subtitle">{metrics['total_meeting_hours']} hours</p>
        </div>
        """, unsafe_allow_html=True)
    
    with col3:
        st.markdown(f"""
        <div class="metric-card-hero">
            <div class="metric-icon">🎯</div>
            <h3 class="metric-title">Focus Time</h3>
            <p class="metric-value">{metrics['estimated_focus_time']}h</p>
            <p class="metric-subtitle">Available for deep work</p>
        </div>
        """, unsafe_allow_html=True)
    
    with col4:
        st.markdown(f"""
        <div class="metric-card-hero">
            <div class="metric-icon">⚡</div>
            <h3 class="metric-title">Efficiency</h3>
            <p class="metric-value">{efficiency:.0f}%</p>
            <p class="metric-subtitle">Focus time ratio</p>
        </div>
        """, unsafe_allow_html=True)

def render_quick_insights(metrics):
    """Render quick insights panel"""
    st.markdown("## Quick Insights")
    
    quick_insights = []
    
    if metrics['after_hours_work'] > 0:
        quick_insights.append(f"🌙 {metrics['after_hours_work']} after-hours sessions detected")
    
    if metrics['back_to_back_meetings'] > 0:
        quick_insights.append(f"🔗 {metrics['back_to_back_meetings']} back-to-back meeting blocks")
    
    if metrics['fragmentation_index'] > 20:
        quick_insights.append(f"🌀 High fragmentation ({metrics['fragmentation_index']} meetings) affecting focus")
    
    if quick_insights:
        st.markdown("""
        <div class="quick-insights">
        """, unsafe_allow_html=True)
        
        for insight in quick_insights:
            st.markdown(f"<div class='insight-item'><strong>{insight}</strong></div>", unsafe_allow_html=True)
        
        st.markdown("</div>", unsafe_allow_html=True)
    else:
        st.info("No significant workload patterns detected")