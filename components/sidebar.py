import streamlit as st

def render_sidebar():
    """Render the professional sidebar with navigation"""
    st.sidebar.markdown("# 🧠 Burnout Sentinel")
    
    # Navigation
    st.sidebar.markdown("## Navigation")
    st.sidebar.markdown("""
    <div class="sidebar-nav">
        <div class="sidebar-item active">
            <span>📊</span> Overview
        </div>
        <div class="sidebar-item">
            <span>📈</span> Analytics
        </div>
        <div class="sidebar-item">
            <span>💡</span> AI Insights
        </div>
        <div class="sidebar-item">
            <span>📋</span> Session History
        </div>
        <div class="sidebar-item">
            <span>⚙️</span> Settings
        </div>
    </div>
    """, unsafe_allow_html=True)
    
    st.sidebar.markdown("---")
    
    # Dataset selection
    st.sidebar.markdown("## 📂 Dataset Selection")
    dataset_choice = st.sidebar.radio(
        "Choose Dataset:",
        ["Sample Data", "October 2025 Data", "Upload CSV"]
    )
    
    uploaded_file = None
    if dataset_choice == "Upload CSV":
        uploaded_file = st.sidebar.file_uploader(
            "Upload your calendar CSV file",
            type=["csv"],
            help="Upload a CSV file with columns: start_time, end_time, title, description, duration_minutes, is_work_hours"
        )
    
    # Analysis button
    st.sidebar.markdown("---")
    run_analysis = st.sidebar.button("🚀 Run Analysis", type="primary", use_container_width=True)
    
    # Export options
    st.sidebar.markdown("## 📤 Export Options")
    st.sidebar.info("After analysis, you can download the full report in JSON format.")
    
    # Concept highlights
    st.sidebar.markdown("## 🧠 Capstone Concepts")
    concepts = [
        "Multi-agent System",
        "Custom Tools", 
        "Sessions & Memory",
        "Context Engineering"
    ]
    
    for concept in concepts:
        st.sidebar.markdown(f"✅ {concept}")
    
    # Instructions
    st.sidebar.markdown("## 📋 Instructions")
    st.sidebar.info("""
    1. Select your dataset
    2. Click 'Run Analysis'
    3. Explore insights and recommendations
    4. Download your report
    """)
    
    return dataset_choice, uploaded_file, run_analysis