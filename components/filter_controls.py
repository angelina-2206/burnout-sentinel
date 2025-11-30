import streamlit as st

def render_filter_controls():
    """Render filter controls for the analytics dashboard"""
    st.markdown("""
    <div class="filter-controls">
        <div class="filter-group">
            <p class="filter-label">Date Range:</p>
            <select>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>Last Quarter</option>
            </select>
        </div>
        <div class="filter-group">
            <p class="filter-label">Meeting Types:</p>
            <select>
                <option>All Types</option>
                <option>Internal</option>
                <option>External</option>
            </select>
        </div>
        <div class="filter-group">
            <p class="filter-label">Risk Levels:</p>
            <select>
                <option>All Risks</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
            </select>
        </div>
        <button class="stButton">Export Data</button>
    </div>
    """, unsafe_allow_html=True)