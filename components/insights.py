import streamlit as st

def render_priority_insights(llm_insights):
    """Render AI insights with priority-based cards"""
    st.markdown("## 💡 AI-Powered Insights")
    
    # Patterns (High Priority)
    patterns = llm_insights.get('patterns', [])
    if patterns:
        st.markdown("""
        <div class="insights-grid">
            <div class="insight-card high">
                <div class="insight-header">
                    <h3 class="insight-title">🚨 Burnout Risk Detected</h3>
                    <span class="insight-priority high">High Priority</span>
                </div>
                <div class="insight-content">
        """, unsafe_allow_html=True)
        
        for pattern in patterns[:2]:  # Show only top 2 patterns
            st.markdown(f"<p>• {pattern}</p>", unsafe_allow_html=True)
        
        st.markdown("</div><p class='insight-action'>💡 Schedule mandatory breaks between meetings</p></div>", unsafe_allow_html=True)
    
    # Risks (Medium Priority)
    risks = llm_insights.get('risks', [])
    if risks:
        st.markdown("""
            <div class="insight-card medium">
                <div class="insight-header">
                    <h3 class="insight-title">⚠️ Workload Optimization Needed</h3>
                    <span class="insight-priority medium">Medium Priority</span>
                </div>
                <div class="insight-content">
        """, unsafe_allow_html=True)
        
        for risk in risks[:2]:  # Show only top 2 risks
            st.markdown(f"<p>• {risk}</p>", unsafe_allow_html=True)
        
        st.markdown("</div><p class='insight-action'>💡 Consolidate meetings to create focus blocks</p></div>", unsafe_allow_html=True)
    
    # Observations (Low Priority)
    observations = llm_insights.get('observations', [])
    if observations:
        st.markdown("""
            <div class="insight-card low">
                <div class="insight-header">
                    <h3 class="insight-title">🔍 Proactive Recommendations</h3>
                    <span class="insight-priority low">Low Priority</span>
                </div>
                <div class="insight-content">
        """, unsafe_allow_html=True)
        
        for observation in observations[:2]:  # Show only top 2 observations
            st.markdown(f"<p>• {observation}</p>", unsafe_allow_html=True)
        
        st.markdown("</div><p class='insight-action'>💡 Evaluate necessity of after-hours work sessions</p></div>", unsafe_allow_html=True)
    
    st.markdown("</div>", unsafe_allow_html=True)

def render_weekly_summary_professional(weekly_summary):
    """Render professional weekly summary"""
    st.markdown("## 📋 Weekly Summary")
    
    if 'opening' in weekly_summary:
        st.info(weekly_summary['opening'])
    
    # Key insights
    if 'insights' in weekly_summary and weekly_summary['insights']:
        st.markdown("### 🔑 Key Insights")
        for insight in weekly_summary['insights']:
            st.markdown(f"- {insight}")
    
    # Actionable suggestions
    if 'suggestions' in weekly_summary and weekly_summary['suggestions']:
        st.markdown("### ✅ Actionable Suggestions")
        for i, suggestion in enumerate(weekly_summary['suggestions'], 1):
            st.markdown(f"{i}. {suggestion}")
    
    # Closing message
    if 'closing' in weekly_summary:
        st.success(weekly_summary['closing'])

def render_feedback_section():
    """Render user feedback section"""
    st.markdown("## 📝 Your Feedback")
    st.markdown("How helpful were these insights?")
    
    col1, col2, col3 = st.columns(3)
    with col1:
        if st.button("👍 Very Helpful"):
            st.success("Thank you for your feedback!")
    with col2:
        if st.button("😐 Somewhat Helpful"):
            st.info("Thank you for your feedback!")
    with col3:
        if st.button("👎 Not Helpful"):
            st.warning("Thank you for your feedback! We'll work to improve.")