import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import useAnalysis from "@/hooks/useAnalysis";
import { Download, Database, Palette, Bell, User } from "lucide-react";
import { jsPDF } from "jspdf";
import "jspdf-autotable";

const Settings = () => {
  const { report } = useAnalysis();
  const [dataset, setDataset] = useState("sample");
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [emailReports, setEmailReports] = useState(false);

  const exportToPDF = () => {
    if (!report) return;
    
    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(22);
    doc.text("Burnout Sentinel Analysis Report", 105, 20, { align: "center" } as any);
    
    // Add subtitle
    doc.setFontSize(16);
    doc.setTextColor(100);
    doc.text("Comprehensive Workload Analysis", 105, 30, { align: "center" } as any);
    
    // Add timestamp and data source information
    doc.setFontSize(12);
    doc.setTextColor(150);
    const timestamp = report.timestamp ? new Date(report.timestamp).toLocaleString() : new Date().toLocaleString();
    doc.text(`Generated: ${timestamp}`, 20, 40);
    
    // Determine data source
    let dataSource = "Sample Data";
    if (report.session_id && report.session_id.includes("october")) {
      dataSource = "October 2025 Dataset";
    } else if (report.session_id && report.session_id.includes("november")) {
      dataSource = "Uploaded CSV File";
    } else if (report.session_id && report.session_id.includes("upload")) {
      dataSource = "Uploaded CSV File";
    }
    
    doc.text(`Data Source: ${dataSource}`, 20, 47);
    
    // Add session ID
    doc.text(`Session ID: ${report.session_id || "N/A"}`, 20, 54);
    
    // Add risk level with color coding
    const riskLevel = report.data_analysis?.overload_analysis?.risk_level || "Unknown";
    let riskColor: [number, number, number] = [0, 0, 0]; // Default black
    
    switch (riskLevel.toLowerCase()) {
      case "high":
        riskColor = [220, 38, 38]; // Red
        break;
      case "medium":
        riskColor = [245, 158, 11]; // Amber
        break;
      case "low":
        riskColor = [16, 185, 129]; // Green
        break;
      default:
        riskColor = [59, 130, 246]; // Blue
    }
    
    doc.setTextColor(riskColor[0], riskColor[1], riskColor[2]);
    doc.setFontSize(14);
    doc.text(`Risk Level: ${riskLevel}`, 20, 65);
    
    // Reset color
    doc.setTextColor(0, 0, 0);
    
    // Add metrics table
    doc.setFontSize(12);
    const metrics = report.data_analysis?.metrics || {};
    const tableData = [
      ["Metric", "Value"],
      ["Total Meetings", metrics.meeting_count ?? "-"],
      ["Meeting Hours", metrics.total_meeting_hours ?? "-"],
      ["Focus Time", `${metrics.estimated_focus_time ?? "-"} hours`],
      ["Back-to-back Meetings", metrics.back_to_back_meetings ?? "-"],
      ["After-hours Work", metrics.after_hours_work ?? "-"],
      ["Fragmentation Index", metrics.fragmentation_index ?? "-"],
    ];
    
    (doc as any).autoTable({
      head: [tableData[0]],
      body: tableData.slice(1),
      startY: 75,
      theme: 'grid',
      styles: { fontSize: 10 },
      headStyles: { fillColor: [59, 130, 246] }, // Blue header
    });
    
    // Add overload analysis
    const finalY = (doc as any).lastAutoTable.finalY || 130;
    let currentY = finalY + 15;
    
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text("Overload Analysis", 20, currentY);
    
    currentY += 10;
    doc.setFontSize(12);
    
    const overload = report.data_analysis?.overload_analysis || {};
    const warnings = overload.warnings || [];
    if (warnings.length > 0) {
      doc.text("Warnings:", 20, currentY);
      currentY += 7;
      
      warnings.slice(0, 5).forEach((warning: string) => {
        const lines = doc.splitTextToSize(`• ${warning}`, 170);
        doc.text(lines, 25, currentY);
        currentY += (lines.length * 6) + 2;
        
        if (currentY > 250) {
          doc.addPage();
          currentY = 20;
        }
      });
    }
    
    // Add AI Insights
    currentY += 10;
    if (currentY > 250) { // Check if we need a new page
      doc.addPage();
      currentY = 20;
    }
    
    doc.setFontSize(16);
    doc.text("AI Insights", 20, currentY);
    
    currentY += 10;
    doc.setFontSize(12);
    
    // Patterns
    const patterns = report.llm_insights?.patterns || [];
    if (patterns.length > 0) {
      doc.text("Patterns Detected:", 20, currentY);
      currentY += 7;
      
      patterns.slice(0, 3).forEach((pattern: string) => {
        const lines = doc.splitTextToSize(`• ${pattern}`, 170);
        doc.text(lines, 25, currentY);
        currentY += (lines.length * 6);
        
        if (currentY > 250) {
          doc.addPage();
          currentY = 20;
        }
      });
    }
    
    // Risks
    currentY += 5;
    if (currentY > 250) {
      doc.addPage();
      currentY = 20;
    }
    
    const risks = report.llm_insights?.risks || [];
    if (risks.length > 0) {
      doc.text("Identified Risks:", 20, currentY);
      currentY += 7;
      
      risks.slice(0, 3).forEach((risk: string) => {
        const lines = doc.splitTextToSize(`• ${risk}`, 170);
        doc.text(lines, 25, currentY);
        currentY += (lines.length * 6);
        
        if (currentY > 250) {
          doc.addPage();
          currentY = 20;
        }
      });
    }
    
    // Observations
    currentY += 5;
    if (currentY > 250) {
      doc.addPage();
      currentY = 20;
    }
    
    const observations = report.llm_insights?.observations || [];
    if (observations.length > 0) {
      doc.text("Observations:", 20, currentY);
      currentY += 7;
      
      observations.slice(0, 3).forEach((observation: string) => {
        const lines = doc.splitTextToSize(`• ${observation}`, 170);
        doc.text(lines, 25, currentY);
        currentY += (lines.length * 6);
        
        if (currentY > 250) {
          doc.addPage();
          currentY = 20;
        }
      });
    }
    
    // Weekly Summary
    currentY += 10;
    if (currentY > 250) {
      doc.addPage();
      currentY = 20;
    }
    
    const weeklySummary = report.weekly_summary || {};
    if (weeklySummary.opening || weeklySummary.insights || weeklySummary.suggestions || weeklySummary.closing) {
      doc.setFontSize(16);
      doc.text("Weekly Summary", 20, currentY);
      
      currentY += 10;
      doc.setFontSize(12);
      
      if (weeklySummary.opening) {
        const lines = doc.splitTextToSize(weeklySummary.opening, 170);
        doc.text(lines, 20, currentY);
        currentY += (lines.length * 6) + 5;
      }
      
      if (currentY > 250) {
        doc.addPage();
        currentY = 20;
      }
      
      if (weeklySummary.insights && weeklySummary.insights.length > 0) {
        doc.setFontSize(14);
        doc.text("Key Insights:", 20, currentY);
        currentY += 8;
        doc.setFontSize(12);
        
        weeklySummary.insights.slice(0, 5).forEach((insight: string) => {
          const lines = doc.splitTextToSize(`• ${insight}`, 170);
          doc.text(lines, 25, currentY);
          currentY += (lines.length * 6) + 2;
          
          if (currentY > 250) {
            doc.addPage();
            currentY = 20;
          }
        });
      }
      
      if (currentY > 250) {
        doc.addPage();
        currentY = 20;
      }
      
      if (weeklySummary.suggestions && weeklySummary.suggestions.length > 0) {
        doc.setFontSize(14);
        doc.text("Actionable Suggestions:", 20, currentY);
        currentY += 8;
        doc.setFontSize(12);
        
        weeklySummary.suggestions.slice(0, 5).forEach((suggestion: string) => {
          const lines = doc.splitTextToSize(`• ${suggestion}`, 170);
          doc.text(lines, 25, currentY);
          currentY += (lines.length * 6) + 2;
          
          if (currentY > 250) {
            doc.addPage();
            currentY = 20;
          }
        });
      }
      
      if (currentY > 250) {
        doc.addPage();
        currentY = 20;
      }
      
      if (weeklySummary.closing) {
        const lines = doc.splitTextToSize(weeklySummary.closing, 170);
        doc.text(lines, 20, currentY);
        currentY += (lines.length * 6);
      }
    }
    
    // Add footer
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(10);
      doc.setTextColor(150);
      doc.text(`Page ${i} of ${pageCount}`, 105, 290, { align: "center" } as any);
      doc.text("Generated by Burnout Sentinel - AI-Powered Workload Analysis", 105, 295, { align: "center" } as any);
    }
    
    // Save the PDF with a descriptive filename
    const fileName = `burnout_sentinel_report_${dataSource.replace(/\s+/g, '_').toLowerCase()}_${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
  };

  const exportToJSON = () => {
    if (!report) return;
    
    const dataStr = JSON.stringify(report, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'burnout_sentinel_report.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const exportToCSV = () => {
    if (!report) return;
    
    // Simple CSV export of metrics
    const metrics = report.data_analysis?.metrics || {};
    let csvContent = "Metric,Value\n";
    
    Object.entries(metrics).forEach(([key, value]) => {
      csvContent += `${key},${value}\n`;
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'burnout_sentinel_metrics.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <DashboardLayout riskLevel="medium">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground">Configure your dashboard preferences</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Analysis Settings */}
          <Card className="glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Analysis Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="dataset">Default Dataset</Label>
                <Select value={dataset} onValueChange={setDataset}>
                  <SelectTrigger id="dataset">
                    <SelectValue placeholder="Select dataset" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sample">Sample Data</SelectItem>
                    <SelectItem value="october_2025">October 2025 Data</SelectItem>
                    <SelectItem value="upload">Upload CSV</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Auto-refresh Analysis</Label>
                  <p className="text-sm text-muted-foreground">Automatically refresh data every hour</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          {/* Appearance Settings */}
          <Card className="glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Appearance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Dark Mode</Label>
                  <p className="text-sm text-muted-foreground">Use dark color scheme</p>
                </div>
                <Switch checked={darkMode} onCheckedChange={setDarkMode} />
              </div>
              
              <div className="space-y-2">
                <Label>Theme Color</Label>
                <div className="flex space-x-2">
                  <div className="w-8 h-8 rounded-full bg-primary cursor-pointer border-2 border-primary"></div>
                  <div className="w-8 h-8 rounded-full bg-blue-500 cursor-pointer"></div>
                  <div className="w-8 h-8 rounded-full bg-green-500 cursor-pointer"></div>
                  <div className="w-8 h-8 rounded-full bg-purple-500 cursor-pointer"></div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Enable Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive alerts for high risk levels</p>
                </div>
                <Switch checked={notifications} onCheckedChange={setNotifications} />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Email Reports</Label>
                  <p className="text-sm text-muted-foreground">Send weekly reports via email</p>
                </div>
                <Switch checked={emailReports} onCheckedChange={setEmailReports} />
              </div>
              
              <div className="space-y-2">
                <Label>Notification Threshold</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select threshold" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High Risk Only</SelectItem>
                    <SelectItem value="medium">Medium & High Risk</SelectItem>
                    <SelectItem value="low">All Risk Levels</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Data Export */}
          <Card className="glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                Data Export
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Export your analysis data in various formats for offline viewing or sharing.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Button 
                  onClick={exportToPDF} 
                  variant="outline" 
                  className="flex flex-col items-center justify-center h-20"
                  disabled={!report}
                >
                  <Download className="h-5 w-5 mb-1" />
                  <span>PDF</span>
                </Button>
                
                <Button 
                  onClick={exportToJSON} 
                  variant="outline" 
                  className="flex flex-col items-center justify-center h-20"
                  disabled={!report}
                >
                  <Download className="h-5 w-5 mb-1" />
                  <span>JSON</span>
                </Button>
                
                <Button 
                  onClick={exportToCSV} 
                  variant="outline" 
                  className="flex flex-col items-center justify-center h-20"
                  disabled={!report}
                >
                  <Download className="h-5 w-5 mb-1" />
                  <span>CSV</span>
                </Button>
              </div>
              
              <div className="pt-4 border-t border-border">
                <h4 className="font-medium mb-2">Export Options</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm">Include Raw Data</Label>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label className="text-sm">Include Charts</Label>
                    <Switch />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Account Settings */}
          <Card className="glass lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Account Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>User ID</Label>
                  <p className="text-sm text-muted-foreground font-mono">
                    {report?.session_id?.substring(0, 8) || "N/A"}
                  </p>
                </div>
                <div className="space-y-2">
                  <Label>Last Analysis</Label>
                  <p className="text-sm text-muted-foreground">
                    {report?.timestamp ? new Date(report.timestamp).toLocaleString() : "Never"}
                  </p>
                </div>
                <div className="space-y-2">
                  <Label>Data Source</Label>
                  <p className="text-sm text-muted-foreground">
                    {report?.session_id?.includes("october") 
                      ? "October 2025 Dataset" 
                      : report?.session_id?.includes("november") || report?.session_id?.includes("upload")
                        ? "Uploaded CSV File"
                        : "Sample Dataset"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;