import streamlit as st

def render_header():
    """Render the professional header with glass morphism effect"""
    st.markdown("""
    <div class="dashboard-header">
        <h1>🧠 Burnout Sentinel</h1>
        <p>AI-Powered Workload Analysis for Better Work-Life Balance</p>
    </div>
    """, unsafe_allow_html=True)