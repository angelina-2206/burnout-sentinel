import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, Info, TrendingUp, Brain, Heart, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

interface InsightsListProps {
  report?: any;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { 
    opacity: 0, 
    y: 20,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 20,
    },
  },
};

export const InsightsList = ({ report }: InsightsListProps) => {
  // Extract risk level from report
  const riskLevel = report?.data_analysis?.overload_analysis?.risk_level || "Unknown";
  
  // Get stress-level-based color classes
  const getStressLevelColors = (level: string) => {
    switch (level.toLowerCase()) {
      case "high": 
        return {
          text: "text-rose-400",
          bg: "bg-rose-900/30",
          border: "border-rose-800/50",
          iconBg: "bg-rose-900/50",
          gradient: "from-rose-600 to-rose-800",
          icon: AlertTriangle
        };
      case "medium": 
        return {
          text: "text-amber-400",
          bg: "bg-amber-900/30",
          border: "border-amber-800/50",
          iconBg: "bg-amber-900/50",
          gradient: "from-amber-500 to-amber-700",
          icon: Activity
        };
      case "low": 
        return {
          text: "text-emerald-400",
          bg: "bg-emerald-900/30",
          border: "border-emerald-800/50",
          iconBg: "bg-emerald-900/50",
          gradient: "from-emerald-500 to-emerald-700",
          icon: Heart
        };
      default: 
        return {
          text: "text-blue-400",
          bg: "bg-blue-900/30",
          border: "border-blue-800/50",
          iconBg: "bg-blue-900/50",
          gradient: "from-blue-500 to-blue-700",
          icon: Brain
        };
    }
  };

  const stressColors = getStressLevelColors(riskLevel);

  // Generate stress-level-based insights
  const insights = report?.llm_insights ? 
    [
      {
        type: 'stress',
        icon: stressColors.icon,
        title: `${riskLevel} Stress Level Detected`,
        description: report.data_analysis?.overload_analysis?.risk_description || 'Based on your meeting patterns and workload distribution',
        color: stressColors.text,
        bg: stressColors.bg,
        border: stressColors.border,
        iconBg: stressColors.iconBg,
        gradient: stressColors.gradient
      },
      {
        type: 'recommendation',
        icon: TrendingUp,
        title: 'Immediate Recommendations',
        description: report.llm_insights.recommendations?.[0] || 'Consider blocking focus time and reducing meeting density',
        color: "text-blue-400",
        bg: "bg-blue-900/30",
        border: "border-blue-800/50",
        iconBg: "bg-blue-900/50",
        gradient: "from-blue-500 to-blue-700"
      },
      {
        type: 'pattern',
        icon: Info,
        title: 'Key Stress Pattern',
        description: report.llm_insights.patterns?.[0] || 'High concentration of meetings affecting focus time',
        color: stressColors.text,
        bg: stressColors.bg,
        border: stressColors.border,
        iconBg: stressColors.iconBg,
        gradient: stressColors.gradient
      },
      {
        type: 'wellness',
        icon: Heart,
        title: 'Wellness Tip',
        description: 'Take regular breaks and practice mindfulness to reduce stress levels',
        color: "text-emerald-400",
        bg: "bg-emerald-900/30",
        border: "border-emerald-800/50",
        iconBg: "bg-emerald-900/50",
        gradient: "from-emerald-500 to-emerald-700"
      },
    ] :
    [
      {
        type: 'stress',
        icon: stressColors.icon,
        title: `${riskLevel} Stress Level`,
        description: 'Based on typical workload patterns and meeting density',
        color: stressColors.text,
        bg: stressColors.bg,
        border: stressColors.border,
        iconBg: stressColors.iconBg,
        gradient: stressColors.gradient
      },
      {
        type: 'recommendation',
        icon: TrendingUp,
        title: 'Focus Time Recommendation',
        description: 'Block 2-3 hours of uninterrupted focus time daily',
        color: "text-blue-400",
        bg: "bg-blue-900/30",
        border: "border-blue-800/50",
        iconBg: "bg-blue-900/50",
        gradient: "from-blue-500 to-blue-700"
      },
      {
        type: 'pattern',
        icon: Info,
        title: 'Common Stress Pattern',
        description: 'Back-to-back meetings reduce productivity by 40%',
        color: stressColors.text,
        bg: stressColors.bg,
        border: stressColors.border,
        iconBg: stressColors.iconBg,
        gradient: stressColors.gradient
      },
      {
        type: 'wellness',
        icon: Heart,
        title: 'Wellness Reminder',
        description: 'Take a 5-minute break every hour to reduce cognitive load',
        color: "text-emerald-400",
        bg: "bg-emerald-900/30",
        border: "border-emerald-800/50",
        iconBg: "bg-emerald-900/50",
        gradient: "from-emerald-500 to-emerald-700"
      },
    ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-1">
          Stress-Level Insights
        </h3>
        <p className="text-sm text-slate-400">
          AI-powered recommendations based on your stress patterns
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-4"
      >
        {insights.map((insight, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ 
              x: 8, 
              scale: 1.02,
              transition: { duration: 0.2 }
            }}
            className={cn(
              "flex items-start space-x-4 p-4 rounded-xl border",
              "transition-all cursor-pointer",
              insight.bg,
              insight.border,
              "hover:shadow-lg hover:shadow-slate-900/50"
            )}
          >
            <motion.div
              whileHover={{ scale: 1.2, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              animate={{
                y: [0, -3, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.1,
                ease: "easeInOut",
              }}
              className={cn(
                "w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0",
                insight.iconBg,
                "border border-current/20 shadow-md"
              )}
            >
              <insight.icon className={cn("w-6 h-6", insight.color)} />
            </motion.div>

            <div className="flex-1 min-w-0">
              <h4 className={cn("text-sm font-semibold mb-1", insight.color)}>
                {insight.title}
              </h4>
              <p className="text-xs text-slate-300">
                {insight.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};