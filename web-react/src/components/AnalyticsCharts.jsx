import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

const AnalyticsCharts = ({ report, loading }) => {
  console.log('AnalyticsCharts render - report:', report, 'loading:', loading);

  const [filters, setFilters] = useState({
    dateRange: 'all',
    riskLevel: 'all'
  });

  // Memoize chart data processing
  const { chartData, isLoading, hasData, riskLevel } = useMemo(() => {
    if (loading) {
      return { chartData: [], isLoading: true, hasData: false };
    }

    if (!report) {
      // Return default data when there's no report
      const defaultData = [
        { day: 'Mon', meetings: 0, hours: 0, riskScore: 0 },
        { day: 'Tue', meetings: 0, hours: 0, riskScore: 0 },
        { day: 'Wed', meetings: 0, hours: 0, riskScore: 0 },
        { day: 'Thu', meetings: 0, hours: 0, riskScore: 0 },
        { day: 'Fri', meetings: 0, hours: 0, riskScore: 0 },
      ];
      return { chartData: defaultData, isLoading: false, hasData: false, riskLevel: 'low' };
    }

    const dailyData = report.data_analysis?.daily_breakdown || {};
    const overallRiskLevel =
      report.data_analysis?.overload_analysis?.risk_level?.toLowerCase() || 'low';
    
    // Convert daily breakdown to chart-friendly format
    const chartData = Object.entries(dailyData).map(([day, meetingCount]) => ({
      day: day.substring(0, 3), // Shorten day name
      meetings: typeof meetingCount === 'number' ? meetingCount : 0,
      // Estimate hours based on average meeting duration (60 minutes)
      hours: typeof meetingCount === 'number' ? meetingCount * 1 : 0, // 1 hour per meeting as a simple estimate
      // Calculate risk score based on meeting count
      riskScore: typeof meetingCount === 'number' ? (meetingCount > 4 ? 0.8 : meetingCount > 2 ? 0.5 : 0.2) : 0,
    }));

    return { chartData, isLoading: false, hasData: chartData.length > 0, riskLevel: overallRiskLevel };
  }, [report, loading]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        {[1, 2].map((i) => (
          <div key={i} className="bg-white rounded-xl shadow-md p-6 animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-64 bg-gray-100 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!hasData) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8 text-center">
        <h3 className="text-xl font-medium text-gray-700 mb-2">No Analytics Data</h3>
        <p className="text-gray-500">Run an analysis to see your workload analytics</p>
      </div>
    );
  }

  // Apply filters to data
  const applyFilters = () => {
    let filteredData = [...chartData];
    
    // Apply date range filter
    if (filters.dateRange !== 'all') {
      const daysToInclude = parseInt(filters.dateRange);
      if (filteredData.length > daysToInclude) {
        const startIndex = filteredData.length - daysToInclude;
        filteredData = filteredData.slice(startIndex);
      }
    }
    
    return filteredData;
  };

  const filteredData = applyFilters();

  // Prepare data for charts
  const days = filteredData.map(item => item.day);
  const meetingCounts = filteredData.map(item => item.meetings);
  const hoursData = filteredData.map(item => item.hours);
  const riskScores = filteredData.map(item => item.riskScore);

  // Choose colors based on overall risk level for this dataset
  const barGradientClass =
    riskLevel === 'high'
      ? 'bg-gradient-to-t from-red-500 to-rose-400'
      : riskLevel === 'medium'
      ? 'bg-gradient-to-t from-amber-400 to-amber-300'
      : 'bg-gradient-to-t from-emerald-500 to-emerald-400';

  // Bar chart data
  const barChartData = {
    labels: days,
    datasets: [
      {
        label: 'Meetings per Day',
        data: meetingCounts,
        backgroundColor: 'rgba(59, 130, 246, 0.7)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1,
      }
    ]
  };

  // Line chart data
  const lineChartData = {
    labels: days,
    datasets: [
      {
        label: 'Estimated Hours',
        data: hoursData,
        fill: false,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1
      },
      {
        label: 'Risk Score',
        data: riskScores,
        fill: false,
        borderColor: 'rgb(255, 99, 132)',
        tension: 0.1
      }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 heading-4">🔍 Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
            <select 
              value={filters.dateRange}
              onChange={(e) => setFilters({...filters, dateRange: e.target.value})}
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="all">All Days</option>
              <option value="7">Last 7 Days</option>
              <option value="14">Last 14 Days</option>
              <option value="30">Last 30 Days</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Risk Level</label>
            <select 
              value={filters.riskLevel}
              onChange={(e) => setFilters({...filters, riskLevel: e.target.value})}
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="all">All Levels</option>
              <option value="high">High Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="low">Low Risk</option>
            </select>
          </div>
        </div>
      </div>

      {/* Meeting Distribution Chart */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 heading-4">📅 Meeting Distribution</h3>
        <div className="h-64 flex items-end justify-around pt-4">
          {barChartData.labels.map((day, index) => {
            const count = barChartData.datasets[0].data[index];
            const maxCount = Math.max(...barChartData.datasets[0].data, 1);
            
            return (
              <div key={day} className="flex flex-col items-center flex-1 px-1">
                <div 
                  className={`w-full ${barGradientClass} rounded-t hover:brightness-110 transition-all duration-300 cursor-pointer`}
                  style={{ height: `${(count / maxCount) * 90}%` }}
                  title={`${day}: ${count} meetings`}
                ></div>
                <span className="text-xs mt-2 text-gray-600">{day}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Focus Time Trend Chart */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 heading-4">📈 Focus Time Trend</h3>
        <div className="h-64">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Grid lines */}
            {[0, 25, 50, 75, 100].map(y => (
              <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#e5e7eb" strokeWidth="0.5" />
            ))}
            
            {/* Hours line */}
            <polyline
              fill="none"
              stroke="#22c55e"
              strokeWidth="2"
              points={hoursData.map((value, index) => {
                const x = (index / (hoursData.length - 1)) * 100;
                const y = 100 - (value / Math.max(...hoursData, 1)) * 80;
                return `${x},${y}`;
              }).join(' ')}
            />
            
            {/* Risk score line */}
            <polyline
              fill="none"
              stroke="#ef4444"
              strokeWidth="2"
              strokeDasharray="4,2"
              points={riskScores.map((value, index) => {
                const x = (index / (riskScores.length - 1)) * 100;
                const y = 100 - value * 80;
                return `${x},${y}`;
              }).join(' ')}
            />
            
            {/* Data points for hours */}
            {hoursData.map((value, index) => {
              const x = (index / (hoursData.length - 1)) * 100;
              const y = 100 - (value / Math.max(...hoursData, 1)) * 80;
              return (
                <circle
                  key={`hours-${index}`}
                  cx={x}
                  cy={y}
                  r="1.5"
                  fill="#22c55e"
                />
              );
            })}
            
            {/* Data points for risk scores */}
            {riskScores.map((value, index) => {
              const x = (index / (riskScores.length - 1)) * 100;
              const y = 100 - value * 80;
              return (
                <circle
                  key={`risk-${index}`}
                  cx={x}
                  cy={y}
                  r="1.5"
                  fill="#ef4444"
                />
              );
            })}
          </svg>
          
          {/* Legend */}
          <div className="flex justify-center mt-4 space-x-6">
            <div className="flex items-center">
              <div className="w-4 h-0.5 bg-emerald-500"></div>
              <span className="text-xs text-gray-600 ml-2">Focus Hours</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-0.5 bg-red-500"></div>
              <span className="text-xs text-gray-600 ml-2">Risk Score</span>
            </div>
          </div>
          
          {/* X-axis labels */}
          <div className="flex justify-between mt-2">
            {days.map((day, index) => (
              <span key={day} className="text-xs text-gray-600" style={{ width: `${100 / days.length}%` }}>
                {day}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCharts;