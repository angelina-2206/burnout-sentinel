import React, { useState } from 'react';
import { motion } from 'framer-motion';

const AIInsights = ({ report, loading, dataset }) => {
  console.log('AIInsights render - report:', report, 'loading:', loading, 'dataset:', dataset);
  const [riskFilter, setRiskFilter] = useState('all');

  if (loading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-xl shadow-md p-6 animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6"></div>
            </div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mt-4"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!report) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8 text-center">
        <h3 className="text-xl font-medium text-gray-700 mb-2">No AI Insights</h3>
        <p className="text-gray-500">Run an analysis to see AI-powered insights</p>
      </div>
    );
  }

  const llm = report.llm_insights || {};
  const patterns = llm.patterns || [];
  const risks = llm.risks || [];
  const observations = llm.observations || [];
  const riskLevel =
    report.data_analysis?.overload_analysis?.risk_level?.toLowerCase() || 'unknown';

  // Filter insights based on risk level
  const filterInsights = (insights) => {
    if (riskFilter === 'all') return insights;
    if (riskFilter === 'high') return insights.filter(insight => insight.toLowerCase().includes('high') || insight.toLowerCase().includes('critical'));
    if (riskFilter === 'medium') return insights.filter(insight => insight.toLowerCase().includes('medium') || insight.toLowerCase().includes('moderate'));
    if (riskFilter === 'low') return insights.filter(insight => insight.toLowerCase().includes('low') || insight.toLowerCase().includes('minor'));
    return insights;
  };

  const filteredPatterns = filterInsights(patterns);
  const filteredRisks = filterInsights(risks);
  const filteredObservations = filterInsights(observations);

  return (
    <div className="space-y-6">
      {/* Context header */}
      <div className="bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-1 heading-4">💡 AI Insights Overview</h3>
          <p className="text-xs text-gray-500 body-text-secondary">
            These insights are generated from the currently selected dataset and its
            computed metrics.
          </p>
        </div>
        <div className="flex flex-col items-start md:items-end gap-2">
          {dataset && (
            <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              Dataset: <span className="ml-1 capitalize">{dataset.replace('_', ' ')}</span>
            </span>
          )}
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold ${
              riskLevel === 'high'
                ? 'bg-red-50 text-red-700 border border-red-100'
                : riskLevel === 'medium'
                ? 'bg-amber-50 text-amber-700 border border-amber-100'
                : riskLevel === 'low'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                : 'bg-gray-50 text-gray-500 border border-gray-100'
            }`}
          >
            Risk level: {riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)}
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 heading-4">🔍 Insight Filters</h3>
        <div className="flex flex-wrap gap-2">
          {['all', 'high', 'medium', 'low'].map((level) => (
            <button
              key={level}
              onClick={() => setRiskFilter(level)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                riskFilter === level
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {level.charAt(0).toUpperCase() + level.slice(1)} Priority
            </button>
          ))}
        </div>
      </div>

      {/* Burnout Patterns */}
      {filteredPatterns.length > 0 && (
        <motion.div 
          className="bg-white rounded-xl shadow-md p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-lg font-medium text-gray-900 mb-4 heading-4">🚨 Burnout Risk Patterns</h3>
          <div className="space-y-4">
            {filteredPatterns.map((pattern, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="p-4 bg-red-50 border border-red-100 rounded-lg"
              >
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">{pattern}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Workload Risks */}
      {filteredRisks.length > 0 && (
        <motion.div 
          className="bg-white rounded-xl shadow-md p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <h3 className="text-lg font-medium text-gray-900 mb-4 heading-4">⚠️ Workload Optimization Risks</h3>
          <div className="space-y-4">
            {filteredRisks.map((risk, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="p-4 bg-amber-50 border border-amber-100 rounded-lg"
              >
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-amber-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-amber-700">{risk}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Observations */}
      {filteredObservations.length > 0 && (
        <motion.div 
          className="bg-white rounded-xl shadow-md p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <h3 className="text-lg font-medium text-gray-900 mb-4 heading-4">💡 Key Observations</h3>
          <div className="space-y-4">
            {filteredObservations.map((observation, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="p-4 bg-blue-50 border border-blue-100 rounded-lg"
              >
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-blue-700">{observation}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* No insights message */}
      {filteredPatterns.length === 0 && filteredRisks.length === 0 && filteredObservations.length === 0 && (
        <div className="bg-white rounded-xl shadow-md p-8 text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">No insights match your filter</h3>
          <p className="mt-1 text-gray-500">Try selecting a different priority level to see more insights.</p>
          <div className="mt-6">
            <button
              onClick={() => setRiskFilter('all')}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Clear Filter
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIInsights;