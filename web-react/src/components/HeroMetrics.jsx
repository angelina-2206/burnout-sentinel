import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const HeroMetrics = ({ report, loading }) => {
  console.log('HeroMetrics render - report:', report, 'loading:', loading);
  
  // Memoize the metrics calculation to prevent unnecessary re-renders
  const { cards, isLoading, hasData } = useMemo(() => {
    if (loading) {
      return { cards: [], isLoading: true, hasData: false };
    }

    if (!report) {
      // Return default cards when there's no report
      const defaultCards = [
        {
          icon: "⚠️",
          title: "Risk Level",
          value: "Unknown",
          subtitle: "Burnout assessment",
          description: "Run analysis to detect risk factors",
          highlightClass: "text-gray-500",
        },
        {
          icon: "⏱️",
          title: "Focus Time",
          value: "-",
          subtitle: "Estimated productive hours",
          description: "Time available for deep work",
        },
        {
          icon: "🕒",
          title: "Work Hours",
          value: "-",
          subtitle: "Total work time",
          description: "Workload analysis pending",
        },
        {
          icon: "📊",
          title: "Meeting Density",
          value: "-",
          subtitle: "Average meetings per day",
          description: "Based on 5-day work week",
        },
      ];
      return { cards: defaultCards, isLoading: false, hasData: false };
    }

    const metrics = report.data_analysis?.metrics || {};
    const overload = report.data_analysis?.overload_analysis || {};

    const totalMeetingHours = metrics.total_meeting_hours || 0;
    const focusHours = metrics.estimated_focus_time || 0;
    const totalWorkHours = totalMeetingHours + focusHours;
    const efficiency = totalWorkHours > 0 ? Math.round((focusHours / totalWorkHours) * 100) : 0;

    const riskLevel = overload.risk_level || "Unknown";
    let riskClass = "";
    if (riskLevel === "High") riskClass = "text-red-500";
    else if (riskLevel === "Medium") riskClass = "text-yellow-500";
    else if (riskLevel === "Low") riskClass = "text-green-500";
    else riskClass = "text-gray-500";

    // Fix: Use warnings array instead of non-existent risk_factors object
    const warnings = overload.warnings || [];
    const riskFactorsText = warnings.length > 0 
      ? `Key factors: ${warnings.join(', ')}`
      : "No significant risk factors detected";

    const cards = [
      {
        icon: "⚠️",
        title: "Risk Level",
        value: riskLevel,
        subtitle: "Burnout assessment",
        description: riskFactorsText,
        highlightClass: riskClass,
      },
      {
        icon: "⏱️",
        title: "Focus Time",
        value: `${focusHours}h`,
        subtitle: "Estimated productive hours",
        description: "Time available for deep work",
      },
      {
        icon: "🕒",
        title: "Work Hours",
        value: `${totalWorkHours}h`,
        subtitle: "Total work time",
        description: "Workload analysis complete",
      },
      {
        icon: "📊",
        title: "Meeting Density",
        value: metrics.meeting_count && totalWorkHours ? `${(metrics.meeting_count / 5).toFixed(1)}/day` : "-", // Approximate daily average
        subtitle: "Average meetings per day",
        description: "Based on 5-day work week",
      },
    ];

    return { cards, isLoading: false, hasData: true };
  }, [report, loading]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white rounded-xl shadow-md p-6 animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-10 bg-gray-200 rounded w-1/2 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!hasData) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8 text-center">
        <h3 className="text-xl font-medium text-gray-700 mb-2">No Analysis Data</h3>
        <p className="text-gray-500">Run an analysis to see your workload metrics</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
          className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300 card-hover"
        >
          <div className="flex justify-between items-start">
            <span className="text-2xl">{card.icon}</span>
            {card.highlightClass && (
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${card.highlightClass.replace('text', 'bg').replace('-500', '-100')} ${card.highlightClass}`}>
                {card.value}
              </span>
            )}
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mt-2 heading-3">{card.value}</h3>
          <p className="text-gray-600 text-sm mt-1 body-text">{card.title}</p>
          <p className="text-gray-500 text-xs mt-3 body-text">{card.description}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default HeroMetrics;