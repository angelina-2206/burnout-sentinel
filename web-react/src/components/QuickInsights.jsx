import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const QuickInsights = ({ report, loading }) => {
  console.log('QuickInsights render - report:', report, 'loading:', loading);
  
  const { insights, isLoading, hasData } = useMemo(() => {
    if (loading) {
      return { insights: [], isLoading: true, hasData: false };
    }
    
    if (!report) {
      // Return default insights when there's no report
      return { 
        insights: [
          "Run an analysis to get AI-powered insights about your workload patterns",
          "The system will detect potential burnout risks and provide recommendations",
          "Focus time trends and meeting density will be analyzed for optimization opportunities"
        ], 
        isLoading: false, 
        hasData: false 
      };
    }
    
    // Extract insights from the report
    const llmInsights = report.llm_insights || {};
    const patterns = llmInsights.patterns || [];
    const risks = llmInsights.risks || [];
    const observations = llmInsights.observations || [];
    
    // Combine all insights
    const allInsights = [...patterns, ...risks, ...observations];
    
    // Limit to 5 insights for better UX
    const limitedInsights = allInsights.slice(0, 5);
    
    return { insights: limitedInsights, isLoading: false, hasData: limitedInsights.length > 0 };
  }, [report, loading]);

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6 mb-8 animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          <div className="h-4 bg-gray-200 rounded w-4/6"></div>
        </div>
      </div>
    );
  }

  if (!hasData) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8 text-center mb-8">
        <h3 className="text-xl font-medium text-gray-700 mb-2">No Quick Insights</h3>
        <p className="text-gray-500">Run an analysis to see AI-powered quick insights</p>
      </div>
    );
  }

  if (insights.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-green-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-lg font-medium text-green-800">Healthy Workload Patterns</h3>
            <div className="mt-2 text-green-700">
              <p>No significant risk factors detected in your current schedule.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <h3 className="text-lg font-medium text-gray-900 mb-4 heading-4">⚡ Quick Insights</h3>
      <div className="space-y-3">
        {insights.map((insight, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="flex items-start p-3 bg-blue-50 rounded-lg border border-blue-100"
          >
            <span className="text-blue-500 mr-2">•</span>
            <span className="text-gray-700 body-text">{insight}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default QuickInsights;