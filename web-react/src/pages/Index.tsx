import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { WorkloadChart } from "@/components/dashboard/WorkloadChart";
import { InsightsList } from "@/components/dashboard/InsightsList";
import { Brain, Calendar, Clock, Zap, Upload, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import useAnalysis from "@/hooks/useAnalysis";
import { exportToPDF } from "@/utils/pdf-export";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const Index = () => {
  const { getReport, loading, error, runAnalysis, activeDataset } = useAnalysis();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const report = getReport(activeDataset);

  useEffect(() => {
    // Run analysis with sample data on component mount
    runAnalysis("sample");
  }, []);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        await runAnalysis("upload", file);
      } catch (error) {
        console.error("File upload failed:", error);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file && file.type === "text/csv") {
      try {
        await runAnalysis("upload", file);
      } catch (error) {
        console.error("File upload failed:", error);
      }
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  if (loading) {
    return (
      <DashboardLayout riskLevel="medium">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-slate-300">Analyzing workload patterns... This may take a moment.</p>
            <p className="mt-2 text-sm text-slate-400">
              {loading ? "Processing calendar data and generating insights..." : "Loading cached data..."}
            </p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout riskLevel="medium">
        <div className="bg-rose-900/30 border border-rose-800/50 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-rose-400">Error</h3>
          <p className="text-rose-300">{error}</p>
          <div className="mt-4 space-y-2">
            <button 
              onClick={() => runAnalysis("sample")}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 mr-2 transition-colors"
            >
              Try Sample Data
            </button>
            <button 
              onClick={() => runAnalysis("october_2025")}
              className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
            >
              Retry October 2025
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!report) {
    return (
      <DashboardLayout riskLevel="medium">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-slate-400">No data available. Select a dataset and run analysis.</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Extract data from report
  const metrics = report.data_analysis?.metrics || {};
  const overload = report.data_analysis?.overload_analysis || {};
  const totalMeetingHours = metrics.total_meeting_hours || 0;
  const focusHours = metrics.estimated_focus_time || 0;
  const totalWorkHours = totalMeetingHours + focusHours;
  const efficiency = totalWorkHours > 0 ? Math.round((focusHours / totalWorkHours) * 100) : 0;
  const riskLevel = overload.risk_level || "Unknown";

  // Get risk level for color coding
  const getRiskColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "high": return "from-rose-600 to-rose-800";
      case "medium": return "from-amber-500 to-amber-700";
      case "low": return "from-emerald-500 to-emerald-700";
      default: return "from-blue-500 to-blue-700";
    }
  };

  return (
    <DashboardLayout riskLevel={riskLevel.toLowerCase()}>
      {/* Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-4">
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Brain className="w-10 h-10 text-blue-400" />
            </motion.div>
            <div>
              <h1 className="text-4xl font-bold text-white">
                Cognitive Load Balancer
              </h1>
              <p className="text-slate-400">
                Your intelligent burnout prevention dashboard
              </p>
            </div>
          </div>
          
          {report && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => exportToPDF(report)}
              className="flex items-center space-x-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-lg shadow-emerald-600/20 transition-all font-semibold"
            >
              <FileText className="w-5 h-5" />
              <span>Export PDF Report</span>
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* CSV Upload Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <div 
          className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
            isDragging 
              ? "border-blue-500 bg-blue-900/20" 
              : "border-slate-700 hover:border-slate-600 bg-slate-800/50"
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={triggerFileInput}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".csv"
            className="hidden"
          />
          <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Upload Your Calendar Data</h3>
          <p className="text-slate-400 mb-4">
            Drag & drop your CSV file here or click to browse
          </p>
          <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg hover:from-blue-700 hover:to-cyan-600 transition-all">
            Select CSV File
          </button>
          <p className="text-xs text-slate-500 mt-3">
            Supported formats: CSV files with calendar event data
          </p>
        </div>
      </motion.div>

      {/* Metrics Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
      >
        <MetricCard
          title="Burnout Risk"
          value={riskLevel}
          icon={Brain}
          variant={riskLevel === "High" ? "danger" : riskLevel === "Medium" ? "warning" : "success"}
          subtitle={`${riskLevel} risk assessment`}
        />
        <MetricCard
          title="Weekly Meetings"
          value={metrics.meeting_count ?? "-"}
          icon={Calendar}
          variant="warning"
          subtitle={`${totalMeetingHours} hours`}
        />
        <MetricCard
          title="Focus Time"
          value={`${focusHours}h`}
          icon={Clock}
          variant="info"
          subtitle="Available for deep work"
        />
        <MetricCard
          title="Efficiency Score"
          value={efficiency}
          icon={Zap}
          variant="default"
          subtitle="Focus time ratio"
        />
      </motion.div>

      {/* Charts & Stress-Level Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <WorkloadChart report={report} />
        </div>
        <div>
          <InsightsList report={report} />
        </div>
      </div>

      {/* Workload Patterns Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6 mb-8"
      >
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-1">
            Workload Patterns
          </h3>
          <p className="text-sm text-slate-400">
            Daily breakdown of meetings and work hours with stress assessment
          </p>
        </div>

        <div className="space-y-4">
          {report.data_analysis?.daily_breakdown && 
            Object.entries(report.data_analysis.daily_breakdown).map(([day, meetingCount]: [string, number]) => {
              // Calculate risk score based on meeting count (simplified)
              const riskScore = meetingCount > 4 ? 0.8 : meetingCount > 2 ? 0.5 : 0.2;
              
              // Determine stress level based on metrics
              let stressLevel = "Low";
              if (riskScore > 0.7) stressLevel = "High";
              else if (riskScore > 0.4) stressLevel = "Medium";
              
              const stressGradient = getRiskColor(stressLevel);
              
              return (
                <motion.div
                  key={day}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  whileHover={{ x: 4, scale: 1.01 }}
                  className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors cursor-pointer border border-slate-700"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stressGradient} flex items-center justify-center`}>
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-white">{day}</p>
                      <p className="text-sm text-slate-400">
                        {meetingCount} meetings
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-medium px-3 py-1 rounded-full bg-gradient-to-r ${stressGradient} text-white`}>
                      {stressLevel} Stress
                    </span>
                  </div>
                </motion.div>
              );
            })
          }
        </div>
      </motion.div>

      {/* Recent Analysis Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-4">
          Recent Analysis
        </h3>
        <div className="space-y-4">
          {[
            { date: '2025-11-28', status: 'Analyzed', meetings: 5, hours: 7.5 },
            { date: '2025-11-27', status: 'Analyzed', meetings: 6, hours: 8.2 },
            { date: '2025-11-26', status: 'Analyzed', meetings: 4, hours: 6.8 },
          ].map((day, index) => (
            <motion.div
              key={day.date}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              whileHover={{ x: 4, scale: 1.01 }}
              className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors cursor-pointer border border-slate-700"
            >
              <div>
                <p className="font-medium text-white">{day.date}</p>
                <p className="text-sm text-slate-400">
                  {day.meetings} meetings • {day.hours}h work time
                </p>
              </div>
              <span className="text-xs font-medium text-emerald-400 px-3 py-1 rounded-full bg-emerald-900/30">
                {day.status}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </DashboardLayout>
  );
};

export default Index;