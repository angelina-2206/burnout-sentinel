import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FilterControls = ({ onFilterChange, report }) => {
  const [dateRange, setDateRange] = useState('all');
  const [riskLevel, setRiskLevel] = useState('all');

  const handleDateRangeChange = (e) => {
    const value = e.target.value;
    setDateRange(value);
    onFilterChange({ dateRange: value, riskLevel });
  };

  const handleRiskLevelChange = (e) => {
    const value = e.target.value;
    setRiskLevel(value);
    onFilterChange({ dateRange, riskLevel: value });
  };

  // Get available risk levels from report
  const getRiskLevels = () => {
    if (!report) return [];
    const overload = report.data_analysis?.overload_analysis;
    const riskLevel = overload?.risk_level;
    if (riskLevel) {
      return ['all', riskLevel];
    }
    return ['all'];
  };

  // Get date range options
  const getDateRangeOptions = () => {
    return [
      { value: 'all', label: 'All Days' },
      { value: '7', label: 'Last 7 Days' },
      { value: '14', label: 'Last 14 Days' },
      { value: '30', label: 'Last 30 Days' }
    ];
  };

  const riskLevels = getRiskLevels();
  const dateRanges = getDateRangeOptions();

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md p-4 mb-6 hover:shadow-lg transition-shadow duration-300"
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div 
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <label className="block text-sm font-medium text-gray-700 mb-1 body-text">Date Range</label>
          <select
            value={dateRange}
            onChange={handleDateRangeChange}
            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 transition duration-200 hover:border-blue-400"
          >
            {dateRanges.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </motion.div>
        
        {riskLevels.length > 1 && (
          <motion.div 
            initial={{ x: 10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-1 body-text">Risk Level</label>
            <select
              value={riskLevel}
              onChange={handleRiskLevelChange}
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 transition duration-200 hover:border-blue-400"
            >
              {riskLevels.map((level) => (
                <option key={level} value={level}>
                  {level === 'all' ? 'All Risk Levels' : level}
                </option>
              ))}
            </select>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default FilterControls;