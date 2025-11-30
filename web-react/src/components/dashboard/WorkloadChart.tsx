import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface WorkloadChartProps {
  report?: any;
}

export const WorkloadChart = ({ report }: WorkloadChartProps) => {
  // Use real data from report or fallback to mock data
  const chartData = report?.data_analysis?.daily_breakdown ? 
    Object.entries(report.data_analysis.daily_breakdown).map(([day, meetingCount]: [string, number]) => ({
      name: day,
      meetings: meetingCount,
      // Estimate hours based on average meeting duration (60 minutes)
      hours: (meetingCount * 1), // 1 hour per meeting as a simple estimate
      // Calculate risk score based on meeting count
      riskScore: meetingCount > 4 ? 0.8 : meetingCount > 2 ? 0.5 : 0.2,
    })) :
    [
      { name: 'Mon', meetings: 4, hours: 6, riskScore: 0.3 },
      { name: 'Tue', meetings: 6, hours: 8, riskScore: 0.6 },
      { name: 'Wed', meetings: 5, hours: 7, riskScore: 0.5 },
      { name: 'Thu', meetings: 8, hours: 9, riskScore: 0.8 },
      { name: 'Fri', meetings: 3, hours: 5, riskScore: 0.2 },
      { name: 'Sat', meetings: 1, hours: 2, riskScore: 0.1 },
      { name: 'Sun', meetings: 0, hours: 1, riskScore: 0.05 },
    ];

  // Get color based on risk score
  const getColorForRisk = (riskScore: number) => {
    if (riskScore > 0.7) return "#ef4444"; // High risk - red
    if (riskScore > 0.4) return "#f59e0b"; // Medium risk - amber
    return "#10b981"; // Low risk - green
  };

  return (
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
          Meeting hours and focus time distribution
        </p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData}>
          <defs>
            {/* Define gradients for different risk levels */}
            <linearGradient id="highRisk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
            </linearGradient>
            <linearGradient id="mediumRisk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.1}/>
            </linearGradient>
            <linearGradient id="lowRisk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
            </linearGradient>
            
            {/* Light blue gradients for meetings and hours */}
            <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9}/>
              <stop offset="50%" stopColor="#60a5fa" stopOpacity={0.7}/>
              <stop offset="95%" stopColor="#93c5fd" stopOpacity={0.4}/>
            </linearGradient>
            <linearGradient id="colorMeetings" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.9}/>
              <stop offset="50%" stopColor="#38bdf8" stopOpacity={0.7}/>
              <stop offset="95%" stopColor="#7dd3fc" stopOpacity={0.4}/>
            </linearGradient>
            
            {/* Enhanced hover gradients */}
            <linearGradient id="colorHoursHover" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={1}/>
              <stop offset="50%" stopColor="#3b82f6" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#60a5fa" stopOpacity={0.5}/>
            </linearGradient>
            <linearGradient id="colorMeetingsHover" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0284c7" stopOpacity={1}/>
              <stop offset="50%" stopColor="#0ea5e9" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.5}/>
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
          <Area 
            type="monotone" 
            dataKey="hours" 
            stroke="#3b82f6" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorHours)" 
            name="Work Hours"
            animationDuration={2000}
          />
          <Area 
            type="monotone" 
            dataKey="meetings" 
            stroke="#0ea5e9" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorMeetings)" 
            name="Meetings"
            animationDuration={2000}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Risk Legend */}
      <div className="flex items-center justify-center mt-4 space-x-6">
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
          <span className="text-xs text-slate-400">High Risk</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-amber-500 mr-2"></div>
          <span className="text-xs text-slate-400">Medium Risk</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-emerald-500 mr-2"></div>
          <span className="text-xs text-slate-400">Low Risk</span>
        </div>
      </div>
    </motion.div>
  );
};