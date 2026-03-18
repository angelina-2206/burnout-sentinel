import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useEffect } from "react";
import useAnalysis from "@/hooks/useAnalysis";
import { AlertTriangle, Lightbulb, TrendingUp, Shield, FileText } from "lucide-react";
import { exportToPDF } from "@/utils/pdf-export";

const Insights = () => {
  const { getReport, loading, error, activeDataset } = useAnalysis();
  const report = getReport(activeDataset);

  if (loading) {
    return (
      <DashboardLayout riskLevel="medium">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Generating AI insights... This may take a moment.</p>
            <p className="mt-2 text-sm text-muted-foreground">Analyzing patterns and generating recommendations</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout riskLevel="medium">
        <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-destructive">Error</h3>
          <p className="text-destructive">{error}</p>
        </div>
      </DashboardLayout>
    );
  }

  if (!report) {
    return (
      <DashboardLayout riskLevel="medium">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-muted-foreground">No data available. Select a dataset and run analysis.</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Extract data from report
  const llmInsights = report.llm_insights || {};
  const weeklySummary = report.weekly_summary || {};
  const overload = report.data_analysis?.overload_analysis || {};
  const riskLevel = overload.risk_level || "Unknown";

  // Get risk level for color coding
  const getRiskColorClasses = (level: string) => {
    switch (level.toLowerCase()) {
      case "high": 
        return {
          bg: "bg-gradient-to-r from-rose-900/50 to-rose-800/30",
          border: "border-rose-800/50",
          text: "text-rose-400",
          icon: "text-rose-500",
          badge: "from-rose-600 to-rose-800"
        };
      case "medium": 
        return {
          bg: "bg-gradient-to-r from-amber-900/50 to-amber-800/30",
          border: "border-amber-800/50",
          text: "text-amber-400",
          icon: "text-amber-500",
          badge: "from-amber-500 to-amber-700"
        };
      case "low": 
        return {
          bg: "bg-gradient-to-r from-emerald-900/50 to-emerald-800/30",
          border: "border-emerald-800/50",
          text: "text-emerald-400",
          icon: "text-emerald-500",
          badge: "from-emerald-500 to-emerald-700"
        };
      default: 
        return {
          bg: "bg-gradient-to-r from-blue-900/50 to-blue-800/30",
          border: "border-blue-800/50",
          text: "text-blue-400",
          icon: "text-blue-500",
          badge: "from-blue-500 to-blue-700"
        };
    }
  };

  const riskColors = getRiskColorClasses(riskLevel);

  return (
    <DashboardLayout riskLevel={riskLevel.toLowerCase()}>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground">AI Insights</h1>
            <p className="text-muted-foreground">Intelligent recommendations powered by LLM analysis</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge 
              variant="outline" 
              className={`text-sm bg-gradient-to-r ${riskColors.badge} text-white px-3 py-1`}
            >
              Risk Level: {riskLevel}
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

        {/* Weekly Summary */}
        <Card className={`glass ${riskColors.bg} ${riskColors.border}`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className={`h-5 w-5 ${riskColors.icon}`} />
              Weekly Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {weeklySummary.opening && (
              <p className="text-muted-foreground">{weeklySummary.opening}</p>
            )}
            
            {weeklySummary.insights && weeklySummary.insights.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2">Key Insights</h3>
                <ul className="space-y-2">
                  {weeklySummary.insights.map((insight: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <span className={riskColors.text + " mr-2"}>•</span>
                      <span className="text-muted-foreground">{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {weeklySummary.suggestions && weeklySummary.suggestions.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2">Actionable Suggestions</h3>
                <ol className="space-y-2 list-decimal list-inside">
                  {weeklySummary.suggestions.map((suggestion: string, index: number) => (
                    <li key={index} className="text-muted-foreground">
                      {suggestion}
                    </li>
                  ))}
                </ol>
              </div>
            )}
            
            {weeklySummary.closing && (
              <p className="font-medium">{weeklySummary.closing}</p>
            )}
          </CardContent>
        </Card>

        {/* Risk Patterns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className={`glass ${riskColors.bg} ${riskColors.border}`}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className={`h-5 w-5 ${riskColors.icon}`} />
                Risk Patterns Detected
              </CardTitle>
            </CardHeader>
            <CardContent>
              {llmInsights.patterns && llmInsights.patterns.length > 0 ? (
                <ul className="space-y-3">
                  {llmInsights.patterns.map((pattern: string, index: number) => (
                    <li 
                      key={index} 
                      className={`flex items-start p-3 rounded-lg ${riskColors.bg} ${riskColors.border}`}
                    >
                      <AlertTriangle className={`h-5 w-5 ${riskColors.icon} mr-3 flex-shrink-0 mt-0.5`} />
                      <span className={riskColors.text}>{pattern}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">No significant risk patterns detected.</p>
              )}
            </CardContent>
          </Card>

          <Card className={`glass ${riskColors.bg} ${riskColors.border}`}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className={`h-5 w-5 ${riskColors.icon}`} />
                Workload Risks
              </CardTitle>
            </CardHeader>
            <CardContent>
              {llmInsights.risks && llmInsights.risks.length > 0 ? (
                <ul className="space-y-3">
                  {llmInsights.risks.map((risk: string, index: number) => (
                    <li 
                      key={index} 
                      className={`flex items-start p-3 rounded-lg ${riskColors.bg} ${riskColors.border}`}
                    >
                      <TrendingUp className={`h-5 w-5 ${riskColors.icon} mr-3 flex-shrink-0 mt-0.5`} />
                      <span className={riskColors.text}>{risk}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">No workload risks identified.</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Observations */}
        <Card className={`glass ${riskColors.bg} ${riskColors.border}`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className={`h-5 w-5 ${riskColors.icon}`} />
              Proactive Observations
            </CardTitle>
          </CardHeader>
          <CardContent>
            {llmInsights.observations && llmInsights.observations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {llmInsights.observations.map((observation: string, index: number) => (
                  <div 
                    key={index} 
                    className={`flex items-start p-4 rounded-lg ${riskColors.bg} ${riskColors.border}`}
                  >
                    <Shield className={`h-5 w-5 ${riskColors.icon} mr-3 flex-shrink-0 mt-0.5`} />
                    <span className={riskColors.text}>{observation}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No proactive observations available.</p>
            )}
          </CardContent>
        </Card>

        {/* Recommendations with Risk-Based Gradients */}
        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Personalized Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {llmInsights.recommendations && llmInsights.recommendations.length > 0 ? (
                llmInsights.recommendations.map((rec: string, index: number) => {
                  // Determine recommendation priority based on content
                  let priority = "medium";
                  if (rec.toLowerCase().includes("immediately") || rec.toLowerCase().includes("urgent")) {
                    priority = "high";
                  } else if (rec.toLowerCase().includes("consider") || rec.toLowerCase().includes("optional")) {
                    priority = "low";
                  }
                  
                  const recColors = getRiskColorClasses(priority);
                  
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 10, scale: 1.02 }}
                      className={`flex items-start p-4 rounded-xl ${recColors.bg} ${recColors.border} border cursor-pointer transition-all`}
                    >
                      <div className={`w-8 h-8 rounded-lg ${recColors.bg} ${recColors.border} border flex items-center justify-center mr-3 flex-shrink-0`}>
                        <FileText className={`w-4 h-4 ${recColors.icon}`} />
                      </div>
                      <div>
                        <p className={recColors.text}>{rec}</p>
                        <Badge 
                          variant="outline" 
                          className={`mt-2 text-xs ${recColors.badge} text-white`}
                        >
                          {priority.charAt(0).toUpperCase() + priority.slice(1)} Priority
                        </Badge>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <p className="text-muted-foreground">No personalized recommendations available.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Insights;