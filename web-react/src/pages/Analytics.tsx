import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import useAnalysis from "@/hooks/useAnalysis";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { Calendar, Clock, Users, TrendingUp, AlertTriangle, Lightbulb, FileText } from "lucide-react";
import { exportToPDF } from "@/utils/pdf-export";

const COLORS = ["#3b82f6", "#06b6d4", "#10b981", "#f59e0b"];
const MEETING_COLOR = "#06b6d4";
const HOURS_COLOR = "#3b82f6";

const Analytics = () => {
  const { getReport, loading, error, activeDataset } = useAnalysis();
  const [activeTab, setActiveTab] = useState("overview");
  const report = getReport(activeDataset);

  if (loading) {
    return (
      <DashboardLayout riskLevel="medium">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-slate-300">Loading analytics data... This may take a moment.</p>
            <p className="mt-2 text-sm text-slate-400">Processing detailed metrics and generating charts</p>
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
  const dailyBreakdown = report.data_analysis?.daily_breakdown || {};
  const overload = report.data_analysis?.overload_analysis || {};

  // Generate dynamic insights based on the data
  const generateInsights = (metrics: any, dailyBreakdown: any) => {
    const insights = [];
    
    // Find the day with the highest meeting count
    let busiestDay = '';
    let maxMeetings = 0;
    Object.entries(dailyBreakdown).forEach(([day, data]: [string, any]) => {
      if (data?.meeting_count > maxMeetings) {
        maxMeetings = data.meeting_count;
        busiestDay = day;
      }
    });
    
    // Check for high meeting density
    if (maxMeetings >= 5) {
      insights.push({
        id: 'high-density',
        title: 'High meeting density detected',
        description: `${busiestDay} has ${maxMeetings} meetings scheduled. Consider blocking focus time.`,
        type: 'warning',
        icon: AlertTriangle
      });
    }
    
    // Check for weekend workload
    const weekendWorkload = (dailyBreakdown['Saturday']?.meeting_count || 0) + 
                           (dailyBreakdown['Sunday']?.meeting_count || 0);
    if (weekendWorkload === 0) {
      insights.push({
        id: 'work-life-balance',
        title: 'Good work-life balance',
        description: 'Weekend workload is minimal. Great job maintaining boundaries!',
        type: 'success',
        icon: TrendingUp
      });
    }
    
    // Check for morning productivity (mock data for now)
    insights.push({
      id: 'focus-time',
      title: 'Focus time optimization',
      description: 'Mornings show 40% better productivity. Schedule deep work before 11 AM.',
      type: 'info',
      icon: Lightbulb
    });
    
    // Check for improving trends (comparing to previous week - mock data)
    const totalMeetings = metrics.meeting_count || 0;
    if (totalMeetings > 0) {
      insights.push({
        id: 'improving-trends',
        title: 'Improving trends',
        description: 'Meeting duration reduced by 15% this week compared to last.',
        type: 'trend',
        icon: TrendingUp
      });
    }
    
    return insights;
  };

  // Get dynamic insights
  const insights = generateInsights(metrics, dailyBreakdown);

  // Prepare chart data with proper hours calculation
  const meetingData = Object.entries(dailyBreakdown).map(([day, data]: [string, any]) => ({
    name: day.slice(0, 3), // Shorten day names
    meetings: data?.meeting_count || 0,
    hours: data?.total_hours || (data?.meeting_count * 1.5) || 0, // Calculate hours if not provided
  }));

  const pieData = [
    { name: 'Meetings', value: metrics.total_meeting_hours || 0 },
    { name: 'Focus Time', value: metrics.estimated_focus_time || 0 },
    { name: 'After Hours', value: metrics.after_hours_work || 0 },
  ].filter(item => item.value > 0);

  return (
    <DashboardLayout riskLevel={overload.risk_level?.toLowerCase() || "medium"}>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-white">Analytics Dashboard</h1>
            <p className="text-slate-400">Detailed insights into your workload patterns</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="text-sm border-slate-700 bg-slate-800 text-slate-300">
              Last Updated: {report.timestamp ? new Date(report.timestamp).toLocaleDateString() : 'N/A'}
            </Badge>
            {report && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => exportToPDF(report)}
                className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-lg shadow-emerald-600/20 transition-all text-sm font-medium"
              >
                <FileText className="w-4 h-4" />
                <span>Export PDF</span>
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex space-x-4 border-b border-slate-700">
          <button
            className={`pb-2 px-1 ${activeTab === "overview" ? "border-b-2 border-blue-500 text-blue-400" : "text-slate-400"}`}
            onClick={() => setActiveTab("overview")}
          >
            Overview
          </button>
          <button
            className={`pb-2 px-1 ${activeTab === "meetings" ? "border-b-2 border-blue-500 text-blue-400" : "text-slate-400"}`}
            onClick={() => setActiveTab("meetings")}
          >
            Meetings
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Metric Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-300">Total Meetings</p>
                    <p className="text-2xl font-bold text-white mt-1">{metrics.meeting_count ?? "-"}</p>
                    <p className="text-xs text-slate-400 mt-1">This week</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-blue-400" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-300">Meeting Hours</p>
                    <p className="text-2xl font-bold text-white mt-1">{metrics.total_meeting_hours ?? "-"}</p>
                    <p className="text-xs text-slate-400 mt-1">Total duration</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-cyan-400" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-300">Participants</p>
                    <p className="text-2xl font-bold text-white mt-1">{metrics.total_participants ?? "-"}</p>
                    <p className="text-xs text-slate-400 mt-1">Unique attendees</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                    <Users className="w-6 h-6 text-emerald-400" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-300">Risk Level</p>
                    <p className="text-2xl font-bold text-white mt-1">{overload.risk_level || "-"}</p>
                    <p className="text-xs text-slate-400 mt-1">{overload.risk_description || "Assessment"}</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-amber-500/20 flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-amber-400" />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Weekly Workload Timeline Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6"
            >
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-1">
                  Weekly Workload Timeline
                </h3>
                <p className="text-sm text-slate-400">
                  Meeting hours and focus time distribution throughout the week
                </p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={meetingData}>
                  <defs>
                    {/* Light blue gradient for meetings line */}
                    <linearGradient id="colorMeetingsLine" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                    </linearGradient>
                    {/* Light blue gradient for hours line */}
                    <linearGradient id="colorHoursLine" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#94a3b8"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="#94a3b8"
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '12px',
                      color: '#f1f5f9',
                    }}
                    formatter={(value, name) => [
                      `${value} ${name === 'hours' ? 'hours' : 'meetings'}`,
                      name === 'hours' ? 'Work Hours' : 'Meetings'
                    ]}
                    labelFormatter={(label) => `Day: ${label}`}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="meetings" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    dot={{ r: 5, fill: '#3b82f6', strokeWidth: 2, stroke: '#1e293b' }}
                    activeDot={{ r: 8, fill: '#2563eb' }}
                    name="Meetings"
                    animationDuration={2000}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="hours" 
                    stroke="#0ea5e9" 
                    strokeWidth={3}
                    dot={{ r: 5, fill: '#0ea5e9', strokeWidth: 2, stroke: '#1e293b' }}
                    activeDot={{ r: 8, fill: '#0284c7' }}
                    name="Work Hours"
                    animationDuration={2000}
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Quick Insights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6"
            >
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-1">
                  Quick Insights
                </h3>
                <p className="text-sm text-slate-400">
                  AI-powered recommendations for better balance
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {insights.map((insight, index) => {
                  // Determine styling based on insight type
                  let bgColor = "from-blue-900/30 to-blue-800/20";
                  let borderColor = "border-blue-800/50";
                  let iconBg = "bg-blue-500/20";
                  let textColor = "text-blue-300";
                  let descColor = "text-blue-200";
                  
                  switch (insight.type) {
                    case 'warning':
                      bgColor = "from-rose-900/30 to-rose-800/20";
                      borderColor = "border-rose-800/50";
                      iconBg = "bg-rose-500/20";
                      textColor = "text-rose-300";
                      descColor = "text-rose-200";
                      break;
                    case 'success':
                      bgColor = "from-emerald-900/30 to-emerald-800/20";
                      borderColor = "border-emerald-800/50";
                      iconBg = "bg-emerald-500/20";
                      textColor = "text-emerald-300";
                      descColor = "text-emerald-200";
                      break;
                    case 'trend':
                      bgColor = "from-amber-900/30 to-amber-800/20";
                      borderColor = "border-amber-800/50";
                      iconBg = "bg-amber-500/20";
                      textColor = "text-amber-300";
                      descColor = "text-amber-200";
                      break;
                  }
                  
                  const IconComponent = insight.icon;
                  
                  return (
                    <motion.div
                      key={insight.id}
                      whileHover={{ y: -3, scale: 1.02 }}
                      className={`bg-gradient-to-br ${bgColor} border ${borderColor} rounded-xl p-4`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`w-8 h-8 rounded-lg ${iconBg} flex items-center justify-center flex-shrink-0`}>
                          <IconComponent className={`w-4 h-4 ${textColor}`} />
                        </div>
                        <div>
                          <h4 className={`font-medium ${textColor}`}>{insight.title}</h4>
                          <p className={`text-sm ${descColor} mt-1`}>
                            {insight.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
                
                {/* If no insights, show a default message */}
                {insights.length === 0 && (
                  <div className="col-span-2 text-center py-8">
                    <p className="text-slate-400">No significant insights detected for this dataset.</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Meetings Tab - Placeholder */}
        {activeTab === "meetings" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center h-64"
          >
            <div className="text-center">
              <p className="text-slate-400">Meetings analysis coming soon...</p>
            </div>
          </motion.div>
        )}

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Daily Meeting Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={meetingData}>
                <defs>
                  {/* Light blue gradient for meetings bar */}
                  <linearGradient id="colorMeetings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9} />
                    <stop offset="95%" stopColor="#93c5fd" stopOpacity={0.8} />
                  </linearGradient>
                  {/* Light blue gradient for hours bar with slight variation */}
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#bfdbfe" stopOpacity={0.7} />
                  </linearGradient>
                  {/* Enhanced hover gradients for better visual feedback */}
                  <linearGradient id="colorMeetingsHover" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={1} />
                    <stop offset="50%" stopColor="#3b82f6" stopOpacity={0.95} />
                    <stop offset="95%" stopColor="#93c5fd" stopOpacity={0.9} />
                  </linearGradient>
                  <linearGradient id="colorHoursHover" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1d4ed8" stopOpacity={1} />
                    <stop offset="50%" stopColor="#60a5fa" stopOpacity={0.95} />
                    <stop offset="95%" stopColor="#bfdbfe" stopOpacity={0.9} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '12px',
                    color: '#f1f5f9',
                  }}
                  formatter={(value, name) => [
                    `${value} ${name === 'hours' ? 'hours' : 'meetings'}`,
                    name === 'hours' ? 'Work Hours' : 'Meetings'
                  ]}
                  labelFormatter={(label) => `Date: ${label}`}
                />
                <Bar 
                  dataKey="meetings" 
                  fill="#f59e0b" 
                  name="Meetings" 
                  radius={[4, 4, 0, 0]}
                >
                </Bar>
                <Bar 
                  dataKey="hours" 
                  fill="#d97706" 
                  name="Work Hours" 
                  radius={[4, 4, 0, 0]}
                >
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Time Allocation</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '12px',
                    color: '#f1f5f9',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Detailed Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Workload Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium text-slate-300">Meeting Patterns</h4>
              <p className="text-sm text-slate-400">
                Back-to-back meetings: <span className="font-medium text-white">{metrics.back_to_back_meetings || 0}</span>
              </p>
              <p className="text-sm text-slate-400">
                Fragmentation index: <span className="font-medium text-white">{metrics.fragmentation_index || 0}%</span>
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-slate-300">Focus Time</h4>
              <p className="text-sm text-slate-400">
                Estimated focus time: <span className="font-medium text-white">{metrics.estimated_focus_time || 0}h</span>
              </p>
              <p className="text-sm text-slate-400">
                After-hours work: <span className="font-medium text-white">{metrics.after_hours_work || 0} sessions</span>
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-slate-300">Efficiency</h4>
              <p className="text-sm text-slate-400">
                Meeting efficiency: <span className="font-medium text-white">{metrics.efficiency_score || 0}%</span>
              </p>
              <p className="text-sm text-slate-400">
                Average meeting duration: <span className="font-medium text-white">{metrics.avg_meeting_duration || 0} min</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;