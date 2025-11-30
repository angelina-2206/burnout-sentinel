import os
import google.generativeai as genai
from typing import Dict, Any
import json


class SummarizerAgent:
    def __init__(self):
        api_key = os.getenv("GOOGLE_API_KEY")
        # Share the same model configuration as AnalyzerAgent
        self.model_name = os.getenv("GEMINI_MODEL", "gemini-2.0-flash")

        if api_key and api_key != "your_actual_google_gemini_api_key_here":
            try:
                genai.configure(api_key=api_key)
                self.model = genai.GenerativeModel(self.model_name)
                self.api_available = True
                print(f"✅ Gemini model initialized for summarizer: {self.model_name}")
            except Exception as e:
                print(
                    f"⚠️  Failed to initialize Gemini model '{self.model_name}' for summarizer: {e}. "
                    "Using mock summaries. You can set GEMINI_MODEL to a supported model name."
                )
                self.model = None
                self.api_available = False
        else:
            self.model = None
            self.api_available = False
            print("⚠️  Google API key not found. Using mock summaries.")

    def generate_weekly_summary(
        self,
        analysis_data: Dict[str, Any],
        llm_analysis: Dict[str, Any],
    ) -> Dict[str, Any]:
        """Generate weekly summary with Google Gemini"""

        if not self.api_available or self.model is None:
            return self._get_mock_summary()

        # Compact context for the LLM
        compact_context = {
            "key_metrics": {
                "meeting_hours": analysis_data["metrics"]["total_meeting_hours"],
                "focus_time": analysis_data["metrics"]["estimated_focus_time"],
                "risk_level": analysis_data["overload_analysis"]["risk_level"],
            },
            "primary_warnings": analysis_data["overload_analysis"]["warnings"][:3],
            "patterns_identified": llm_analysis.get("patterns", [])[:2],
        }

        prompt = f"""
        Based on this workload analysis, create a helpful weekly summary:

        COMPACT CONTEXT:
        {json.dumps(compact_context, indent=2)}

        Please provide:
        1. A friendly opening that acknowledges the user's work
        2. 2-3 key insights about their schedule patterns
        3. 3 actionable suggestions to improve work-life balance
        4. An encouraging closing

        Keep it concise, compassionate, and practical. Use bullet points for suggestions.

        Return ONLY valid JSON format with: opening (string), insights (array), suggestions (array), closing (string).
        """

        try:
            response = self.model.generate_content(prompt)
            summary_text = response.text.strip()

            # Clean the response
            if summary_text.startswith("```json"):
                summary_text = summary_text[7:-3]
            elif summary_text.startswith("```"):
                summary_text = summary_text[3:-3]

            summary = json.loads(summary_text)
            return summary

        except Exception as e:
            print(
                f"⚠️  Gemini API error for model '{self.model_name}': {e}. "
                "Using mock summary. Try setting GEMINI_MODEL to a supported model (e.g. 'gemini-pro')."
            )
            return self._get_mock_summary()

    def _get_mock_summary(self):
        """Return mock summary when API is unavailable"""
        return {
            "opening": "Hello! Here's your weekly workload analysis.",
            "insights": [
                "Your schedule shows a high density of meetings, particularly in the middle of the week",
                "Several after-hours work sessions suggest potential work-life balance challenges",
            ],
            "suggestions": [
                "Try to consolidate meetings to create longer focus blocks",
                "Consider setting boundaries around after-hours work",
                "Schedule dedicated focus time in your calendar",
            ],
            "closing": "Remember to prioritize your well-being while staying productive!",
        }
