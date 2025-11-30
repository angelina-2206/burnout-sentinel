import os
import google.generativeai as genai
from typing import Dict, Any
import json


class AnalyzerAgent:
    def __init__(self):
        api_key = os.getenv("GOOGLE_API_KEY")
        # Allow overriding the model from environment, with a sensible default
        # Newer Gemini models (e.g. gemini-2.0-flash) are preferred over deprecated 1.5 series.
        self.model_name = os.getenv("GEMINI_MODEL", "gemini-2.0-flash")

        if api_key and api_key != "your_actual_google_gemini_api_key_here":
            try:
                genai.configure(api_key=api_key)
                self.model = genai.GenerativeModel(self.model_name)
                self.api_available = True
                print(f"✅ Gemini model initialized: {self.model_name}")
            except Exception as e:
                print(
                    f"⚠️  Failed to initialize Gemini model '{self.model_name}': {e}. "
                    "Using mock analysis. You can set GEMINI_MODEL to a supported model name."
                )
                self.model = None
                self.api_available = False
        else:
            self.model = None
            self.api_available = False
            print("⚠️  Google API key not found. Using mock analysis.")

    def analyze_workload_patterns(self, analysis_data: Dict[str, Any]) -> Dict[str, Any]:
        """Analyze workload patterns using Google Gemini"""

        if not self.api_available or self.model is None:
            return self._get_mock_analysis()

        prompt = f"""
        Analyze this workload data and provide key insights:

        METRICS:
        - Total Meeting Hours: {analysis_data['metrics']['total_meeting_hours']}
        - Back-to-back Meetings: {analysis_data['metrics']['back_to_back_meetings']}
        - After-hours Work: {analysis_data['metrics']['after_hours_work']}
        - Estimated Focus Time: {analysis_data['metrics']['estimated_focus_time']} hours
        - Fragmentation Index: {analysis_data['metrics']['fragmentation_index']}

        OVERLOAD WARNINGS: {analysis_data['overload_analysis']['warnings']}
        RISK LEVEL: {analysis_data['overload_analysis']['risk_level']}

        Provide a concise analysis focusing on:
        1. Key workload patterns
        2. Potential burnout risks
        3. Data-driven observations

        Return ONLY valid JSON format with: patterns (array), risks (array), observations (array).
        """

        try:
            response = self.model.generate_content(prompt)
            analysis_text = response.text.strip()

            # Clean the response (sometimes Gemini adds markdown)
            if analysis_text.startswith("```json"):
                analysis_text = analysis_text[7:-3]  # Remove ```json and ```
            elif analysis_text.startswith("```"):
                analysis_text = analysis_text[3:-3]  # Remove ``` and ```

            analysis = json.loads(analysis_text)
            return analysis

        except Exception as e:
            # Common case: model name not supported for this API version / project
            print(
                f"⚠️  Gemini API error for model '{self.model_name}': {e}. "
                "Using mock analysis. Try setting GEMINI_MODEL to a supported model (e.g. 'gemini-pro')."
            )
            return self._get_mock_analysis()

    def _get_mock_analysis(self):
        """Return mock analysis when API is unavailable"""
        return {
            "patterns": [
                "High meeting density in mid-week periods",
                "Multiple back-to-back meetings reducing focus time",
                "Evening work sessions indicating potential overload",
            ],
            "risks": [
                "Burnout risk from sustained high meeting load",
                "Reduced deep work capacity affecting productivity",
            ],
            "observations": [
                "Consider consolidating meetings to create focus blocks",
                "Evaluate necessity of after-hours work sessions",
            ],
        }
