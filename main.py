import os
import pandas as pd
from dotenv import load_dotenv
from sessions.session_manager import SessionManager
from tools.calendar_tools import CalendarAnalysisTools
from agents.analyzer_agent import AnalyzerAgent
from agents.summarizer_agent import SummarizerAgent
import json
from datetime import datetime

class CognitiveLoadBalancer:
    def __init__(self):
        load_dotenv()
        self.session_manager = SessionManager()
        self.calendar_tools = CalendarAnalysisTools()
        self.analyzer_agent = AnalyzerAgent()
        self.summarizer_agent = SummarizerAgent()
    
    def _convert_dates_to_strings(self, obj):
        """Recursively convert date objects to strings in dictionaries and lists"""
        if isinstance(obj, dict):
            return {str(k) if isinstance(k, (datetime, pd.Timestamp)) else k: 
                    self._convert_dates_to_strings(v) for k, v in obj.items()}
        elif isinstance(obj, list):
            return [self._convert_dates_to_strings(item) for item in obj]
        elif isinstance(obj, (datetime, pd.Timestamp)):
            return obj.isoformat()
        else:
            return obj
    
    def run_analysis_pipeline(self, user_id: str, data_file: str, use_llm: bool = True) -> dict:
        """Run the complete sequential agent pipeline.

        When use_llm is False, this will skip external Gemini calls and use
        the built-in mock analysis/summary for a much faster response. This is
        useful for large datasets in a prototype where latency is critical.
        """
        
        print("🚀 Starting Cognitive Load Balancer Analysis...")
        
        # Initialize session (Session & Memory concept)
        session_id = self.session_manager.initialize_user_session(user_id)
        print(f"📝 Session initialized: {session_id}")
        
        # Step 1: Load and analyze data (Custom Tools concept)
        print("📊 Step 1: Analyzing calendar data with custom tools...")
        df = self.calendar_tools.load_calendar_data(data_file)
        analysis_data = self.calendar_tools.generate_weekly_summary_data(df)
        
        # Convert dates to strings to avoid JSON serialization issues
        analysis_data = self._convert_dates_to_strings(analysis_data)
        
        # Step 2 & 3: LLM analysis and summary (can be disabled for speed)
        if use_llm:
            print("🤖 Step 2: Running workload pattern analysis with Analyzer Agent...")
            llm_analysis = self.analyzer_agent.analyze_workload_patterns(analysis_data)

            print("💡 Step 3: Generating insights with Summarizer Agent (context compaction)...")
            summary = self.summarizer_agent.generate_weekly_summary(analysis_data, llm_analysis)
        else:
            print("⏩ Skipping external LLM calls (using fast mock insights for prototype)...")
            # Use the agents' built-in mock outputs to avoid any network latency
            llm_analysis = self.analyzer_agent._get_mock_analysis()
            summary = self.summarizer_agent._get_mock_summary()

        # Convert all data to be JSON serializable
        llm_analysis = self._convert_dates_to_strings(llm_analysis)
        summary = self._convert_dates_to_strings(summary)
        
        # Update session with results (Session & Memory concept)
        self.session_manager.session_service.add_metrics_to_history(
            session_id, analysis_data['metrics']
        )
        self.session_manager.session_service.add_summary(
            session_id, json.dumps(summary, default=str)
        )
        
        # Compile final report
        final_report = {
            'session_id': session_id,
            'timestamp': datetime.now().isoformat(),
            'data_analysis': analysis_data,
            'llm_insights': llm_analysis,
            'weekly_summary': summary,
            'concepts_demonstrated': [
                "Multi-agent System (Sequential Agents)",
                "Custom Tools (Calendar Analysis)",
                "Sessions & Memory (InMemorySessionService)", 
                "Context Engineering (Compaction in Summaries)"
            ]
        }
        
        print("✅ Analysis complete!")
        return final_report

    # [Keep all your display methods the same - display_basic_report, display_october_report, etc.]

def main():
    # Initialize the system
    sentinel = CognitiveLoadBalancer()
    
    print("🧠 COGNITIVE LOAD BALANCER - DATASET SELECTION")
    print("=" * 50)
    print("Choose dataset to analyze:")
    print("1. Sample Data (small dataset for testing)")
    print("2. October 2025 Data (full capstone dataset)")
    print("=" * 50)
    
    choice = input("Enter your choice (1 or 2): ").strip()
    
    if choice == "1":
        data_file = "data/sample_data.csv"
        user_id = "sample_user_001"
        display_mode = "basic"
        print("\n📁 Using: Sample Data (Testing)")
    elif choice == "2":
        data_file = "data/burnout_sentinel_october_2025.csv"
        user_id = "professional_user_oct2025"
        display_mode = "october"
        print("\n📁 Using: October 2025 Dataset (Full Analysis)")
    else:
        print("❌ Invalid choice. Using sample data.")
        data_file = "data/sample_data.csv"
        user_id = "sample_user_001"
        display_mode = "basic"
    
    # Run analysis
    try:
        print(f"\n📊 Analyzing: {data_file}")
        # CLI path uses full LLM pipeline by default
        report = sentinel.run_analysis_pipeline(user_id, data_file, use_llm=True)
        
        # Display results based on dataset
        if display_mode == "october":
            sentinel.display_october_report(report, data_file)
            output_file = 'october_2025_workload_report.json'
        else:
            sentinel.display_basic_report(report)
            output_file = 'weekly_report.json'
        
        # Save full report with enhanced JSON serialization
        try:
            # Use our date conversion method
            serializable_report = sentinel._convert_dates_to_strings(report)
            
            with open(output_file, 'w', encoding='utf-8') as f:
                json.dump(serializable_report, f, indent=2, ensure_ascii=False, default=str)
            
            print(f"\n💾 Full report saved to '{output_file}'")
            print("🎉 Capstone project completed successfully!")
            
        except Exception as e:
            print(f"⚠️  Could not save report: {e}")
            print("✅ But the analysis completed successfully! All concepts demonstrated.")
        
    except FileNotFoundError as e:
        print(f"❌ Data file not found: {e}")
        print("Please make sure the CSV file exists in the data/ folder")
    except Exception as e:
        print(f"❌ Error during analysis: {str(e)}")
        print("Please check your data file and API configuration.")

if __name__ == "__main__":
    main()