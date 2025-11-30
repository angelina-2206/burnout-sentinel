# Burnout Sentinel: Cognitive Load Balancer

An AI-powered workload analysis system that helps identify burnout risks and provides actionable insights for better work-life balance.

## 🚀 Quick Start

There are two ways to run the application:

### Option 1: Streamlit Frontend (Simpler Setup)
1. Install required dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Run the Streamlit web interface:
   ```bash
   streamlit run app.py
   ```

3. Open your browser to http://localhost:8501

### Option 2: React Frontend with API Backend (Full Feature Set)
1. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Start the API server:
   ```bash
   python api_server.py
   ```
   The API server will be available at http://localhost:8000

3. In a new terminal, navigate to the React frontend directory and install dependencies:
   ```bash
   cd web-react
   npm install
   ```

4. Start the React frontend:
   ```bash
   npm run dev
   ```
   The React frontend will be available at http://localhost:8080

5. Open your browser to http://localhost:8080

## 🧠 Current Features

- **Multi-Agent System**: Uses AnalyzerAgent and SummarizerAgent for comprehensive analysis
- **Custom Tools**: Calendar analysis tools for workload pattern detection
- **Sessions & Memory**: Tracks analysis history and user sessions
- **Context Engineering**: Compacts context for efficient LLM processing
- **Interactive Dashboard**: Modern web interface with visual analytics
- **Real-time Analysis**: Instant workload pattern analysis with progress indicators
- **Export Capabilities**: Download full reports in JSON format and PDF format
- **AI-Powered Analysis**: Utilizes Google's Gemini 2.0 Flash model for intelligent insights

## 📁 Project Structure

```
burnout_sentinel/
├── app.py                 # Main Streamlit application
├── main.py               # Core logic and CognitiveLoadBalancer class
├── visualizations.py     # Chart and graph generation
├── api_server.py         # FastAPI backend server
├── components/           # Modular UI components
│   ├── __init__.py
│   ├── header.py         # Landing page header
│   ├── metrics.py        # Metrics cards display
│   ├── charts.py         # Interactive charts
│   ├── insights.py       # AI insights presentation
│   └── sidebar.py        # Control panel
├── utils/
│   ├── __init__.py
│   ├── data_loader.py    # CSV loading utilities
│   ├── formatters.py     # Data formatting helpers
│   └── pdf_generator.py  # PDF report generation
├── assets/
│   └── custom.css        # Custom styling
├── data/                 # Sample datasets
├── agents/               # AI agent implementations
├── sessions/             # Session management
├── tools/                # Custom analysis tools
├── web-react/            # React frontend implementation
└── requirements.txt      # Python dependencies
```

## 🎯 Usage

1. **Select Dataset**: Choose between Sample Data, October 2025 Data, or upload your own CSV
2. **Run Analysis**: Click the "Run Analysis" button to start the cognitive load assessment
3. **Explore Insights**: Navigate through the tabbed interface to view:
   - Overview Metrics: Key workload statistics and risk assessment
   - Visual Analytics: Interactive charts and graphs
   - AI Insights: LLM-generated patterns, risks, and recommendations
   - Technical Details: Implementation information and raw data
4. **Download Report**: Export the full analysis in JSON or PDF format

## 🛠️ Technical Implementation

The system demonstrates several capstone concepts:

- **Multi-agent System**: Sequential agents for specialized analysis tasks
- **Custom Tools**: Calendar analysis tools for workload pattern detection
- **Sessions & Memory**: In-memory session service for tracking analysis history
- **Context Engineering**: Compaction techniques for efficient LLM processing
- **AI Integration**: Google's Gemini 2.0 Flash model for natural language processing

## 📊 Data Requirements

For custom CSV uploads, ensure your file includes these columns:
- `start_time`: Meeting start datetime
- `end_time`: Meeting end datetime
- `title`: Meeting title
- `description`: Meeting description
- `duration_minutes`: Meeting duration in minutes
- `is_work_hours`: Boolean indicating if meeting is during work hours

## 🔐 API Configuration

To enable full AI analysis capabilities, set your Google Gemini API key in a `.env` file:
```
GOOGLE_API_KEY=your_actual_google_gemini_api_key_here
```

Without an API key, the system will use mock analysis data.

## ⚡ Performance Mode for October 2025 Dataset

For the large `burnout_sentinel_october_2025.csv` dataset, the backend skips live Gemini
LLM calls and uses the built-in mock insights/summary to keep response times low for this
prototype. All numeric metrics, overload analysis, and daily breakdowns are still computed
from the real October 2025 CSV data. Other datasets (sample and uploaded CSVs) continue to
use live Gemini analysis when configured.

## 🔮 Future Advancements

Features planned for future implementation:

- **Enhanced Export Options**: Additional export formats and customization
- **Mobile-first Wellness Coach**: Daily micro-interventions delivered via mobile app
- **Google Calendar API Integration**: Direct calendar synchronization for real-time workload analysis
- **Privacy-preserving Organizational Analytics**: Department-level stress trends with anonymized data
- **Personalized Intervention Engine**: AI-driven suggestions for specific breaks, exercises, and boundary-setting