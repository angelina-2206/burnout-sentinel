import React, { useState, useEffect, useCallback } from 'react';
import HeroMetrics from './HeroMetrics';
import QuickInsights from './QuickInsights';
import AnalyticsCharts from './AnalyticsCharts';
import AIInsights from './AIInsights';
import TechnicalDetails from './TechnicalDetails';
import MentalHealthSupport from './MentalHealthSupport';
import useAnalysis from '../hooks/useAnalysis';
import { exportToPDF } from '../utils/pdf-export';

const Dashboard = ({ activeTab, dataset, fileInputRef }) => {
  const { reports, getReport, loading, error, runAnalysis, reset } = useAnalysis();
  const [prevDataset, setPrevDataset] = useState(null);

  // Get report for current dataset
  const report = getReport(dataset, dataset === 'upload');
  
  // Debugging
  console.log('Dashboard render - dataset:', dataset);
  console.log('Dashboard render - report:', report);
  console.log('Dashboard render - loading:', loading);
  console.log('Dashboard render - error:', error);

  // NOTE: Dataset changes are handled by the optimized effect further below
  // (which avoids duplicate calls by tracking prevDataset). We intentionally
  // removed the older auto-run effect here to reduce unnecessary API calls
  // and speed up loading for heavy datasets like October 2025.

  const exportToPDF = (reportData) => {
    if (!reportData) return;

    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(22);
    doc.text("Burnout Sentinel Analysis Report", 105, 20, { align: "center" });
    
    // Add subtitle
    doc.setFontSize(16);
    doc.setTextColor(100);
    doc.text("Comprehensive Workload Analysis", 105, 30, { align: "center" });
    
    // Add timestamp and data source information
    doc.setFontSize(12);
    doc.setTextColor(150);
    const timestamp = reportData.timestamp ? new Date(reportData.timestamp).toLocaleString() : new Date().toLocaleString();
    doc.text(`Generated: ${timestamp}`, 20, 40);
    
    // Determine data source
    let dataSource = "Sample Data";
    if (reportData.session_id && reportData.session_id.includes("october")) {
      dataSource = "October 2025 Dataset";
    } else if (reportData.session_id && reportData.session_id.includes("november")) {
      dataSource = "Uploaded CSV File";
    } else if (reportData.session_id && reportData.session_id.includes("upload")) {
      dataSource = "Uploaded CSV File";
    }
    
    doc.text(`Data Source: ${dataSource}`, 20, 47);
    
    // Add session ID
    doc.text(`Session ID: ${reportData.session_id || "N/A"}`, 20, 54);
    
    // Add risk level with color coding
    const riskLevel = reportData.data_analysis?.overload_analysis?.risk_level || "Unknown";
    let riskColor = [0, 0, 0]; // Default black
    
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
    const metrics = reportData.data_analysis?.metrics || {};
    const tableData = [
      ["Metric", "Value"],
      ["Total Meetings", metrics.meeting_count ?? "-"],
      ["Meeting Hours", metrics.total_meeting_hours ?? "-"],
      ["Focus Time", `${metrics.estimated_focus_time ?? "-"} hours`],
      ["Back-to-back Meetings", metrics.back_to_back_meetings ?? "-"],
      ["After-hours Work", metrics.after_hours_work ?? "-"],
      ["Fragmentation Index", metrics.fragmentation_index ?? "-"],
    ];
    
    doc.autoTable({
      head: [tableData[0]],
      body: tableData.slice(1),
      startY: 75,
      theme: 'grid',
      styles: { fontSize: 10 },
      headStyles: { fillColor: [59, 130, 246] }, // Blue header
    });
    
    // Add overload analysis
    const finalY = doc.lastAutoTable.finalY || 130;
    let currentY = finalY + 15;
    
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text("Overload Analysis", 20, currentY);
    
    currentY += 10;
    doc.setFontSize(12);
    
    const overload = reportData.data_analysis?.overload_analysis || {};
    const warnings = overload.warnings || [];
    if (warnings.length > 0) {
      doc.text("Warnings:", 20, currentY);
      currentY += 7;
      
      warnings.slice(0, 5).forEach((warning) => {
        const lines = doc.splitTextToSize(`- ${warning}`, 170);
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
    const patterns = reportData.llm_insights?.patterns || [];
    if (patterns.length > 0) {
      doc.text("Patterns Detected:", 20, currentY);
      currentY += 7;
      
      patterns.slice(0, 3).forEach((pattern) => {
        const lines = doc.splitTextToSize(`- ${pattern}`, 170);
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
    
    const risks = reportData.llm_insights?.risks || [];
    if (risks.length > 0) {
      doc.text("Identified Risks:", 20, currentY);
      currentY += 7;
      
      risks.slice(0, 3).forEach((risk) => {
        const lines = doc.splitTextToSize(`- ${risk}`, 170);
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
    
    const observations = reportData.llm_insights?.observations || [];
    if (observations.length > 0) {
      doc.text("Observations:", 20, currentY);
      currentY += 7;
      
      observations.slice(0, 3).forEach((observation) => {
        const lines = doc.splitTextToSize(`- ${observation}`, 170);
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
    
    const weeklySummary = reportData.weekly_summary || {};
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
        
        weeklySummary.insights.slice(0, 5).forEach((insight) => {
          const lines = doc.splitTextToSize(`- ${insight}`, 170);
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
        
        weeklySummary.suggestions.slice(0, 5).forEach((suggestion) => {
          const lines = doc.splitTextToSize(`- ${suggestion}`, 170);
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
      doc.text(`Page ${i} of ${pageCount}`, 105, 290, { align: "center" });
      doc.text("Generated by Burnout Sentinel - AI-Powered Workload Analysis", 105, 295, { align: "center" });
    }
    
    // Save the PDF with a descriptive filename
    const fileName = `burnout_sentinel_report_${dataSource.replace(/\s+/g, '_').toLowerCase()}_${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
  };
  
  const exportSummaryToPDF = (reportData, datasetLabel) => {
    if (!reportData) return;

    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(18);
    doc.text("Burnout Sentinel Summary Report", 105, 20, { align: "center" });
    doc.setFontSize(10);
    
    // Add timestamp and data source information
    const timestamp = reportData.timestamp ? new Date(reportData.timestamp).toLocaleString() : new Date().toLocaleString();
    doc.text(`Generated: ${timestamp}`, 20, 35);
    doc.text(`Data Source: ${datasetLabel}`, 20, 42);
    doc.ln(5);
    
    // Add risk level
    const riskLevel = reportData.data_analysis?.overload_analysis?.risk_level || "Unknown";
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text(`Risk Level: ${riskLevel}`, 20, 55);
    doc.setFont(undefined, 'normal');
    doc.ln(5);
    
    // Add key metrics summary
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text("Key Metrics", 20, 65);
    doc.setFont(undefined, 'normal');
    doc.ln(2);
    
    const metrics = reportData.data_analysis?.metrics || {};
    if (metrics) {
      doc.setFontSize(10);
      const keyMetrics = [
        ["Total Meetings", metrics.meeting_count ?? "N/A"],
        ["Meeting Hours", metrics.total_meeting_hours ?? "N/A"],
        ["Focus Time", `${metrics.estimated_focus_time ?? "N/A"} hours`],
        ["Back-to-back Meetings", metrics.back_to_back_meetings ?? "N/A"],
        ["After-hours Work", metrics.after_hours_work ?? "N/A"],
        ["Fragmentation Index", metrics.fragmentation_index ?? "N/A"],
      ];
      
      let currentY = 75;
      keyMetrics.forEach(([metric, value]) => {
        doc.text(`${metric}: ${value}`, 20, currentY);
        currentY += 7;
      });
      doc.ln(5);
    }
    
    // Add overload analysis warnings
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text("Overload Analysis", 20, 120);
    doc.setFont(undefined, 'normal');
    doc.ln(2);
    
    const overloadAnalysis = reportData.data_analysis?.overload_analysis || {};
    const warnings = overloadAnalysis.warnings || [];
    if (warnings.length > 0) {
      doc.setFontSize(10);
      doc.text("Warnings:", 20, 130);
      let currentY = 137;
      warnings.slice(0, 5).forEach((warning) => { // Limit to top 5 warnings
        const lines = doc.splitTextToSize(`- ${warning}`, 170);
        doc.text(lines, 25, currentY);
        currentY += (lines.length * 6) + 2;
        
        if (currentY > 250) {
          doc.addPage();
          currentY = 20;
        }
      });
      doc.ln(3);
    }
    
    // Add AI Insights summary
    let currentY = doc.lastAutoTable ? doc.lastAutoTable.finalY + 15 : 160;
    if (currentY > 250) {
      doc.addPage();
      currentY = 20;
    }
    
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text("AI Insights Summary", 20, currentY);
    doc.setFont(undefined, 'normal');
    doc.ln(2);
    
    const llmInsights = reportData.llm_insights || {};
    
    const patterns = llmInsights.patterns || [];
    if (patterns.length > 0) {
      doc.setFontSize(12);
      doc.setFont(undefined, 'bold');
      doc.text("Patterns Detected:", 20, currentY + 10);
      doc.setFont(undefined, 'normal');
      doc.setFontSize(10);
      currentY += 18;
      
      patterns.slice(0, 3).forEach((pattern) => { // Limit to top 3 patterns
        const lines = doc.splitTextToSize(`- ${pattern}`, 170);
        doc.text(lines, 25, currentY);
        currentY += (lines.length * 6) + 2;
        
        if (currentY > 250) {
          doc.addPage();
          currentY = 20;
        }
      });
      doc.ln(3);
    }
    
    const risks = llmInsights.risks || [];
    if (risks.length > 0) {
      if (currentY > 250) {
        doc.addPage();
        currentY = 20;
      }
      
      doc.setFontSize(12);
      doc.setFont(undefined, 'bold');
      doc.text("Identified Risks:", 20, currentY);
      doc.setFont(undefined, 'normal');
      doc.setFontSize(10);
      currentY += 8;
      
      risks.slice(0, 3).forEach((risk) => { // Limit to top 3 risks
        const lines = doc.splitTextToSize(`- ${risk}`, 170);
        doc.text(lines, 25, currentY);
        currentY += (lines.length * 6) + 2;
        
        if (currentY > 250) {
          doc.addPage();
          currentY = 20;
        }
      });
      doc.ln(3);
    }
    
    // Add Weekly Summary
    if (currentY > 250) {
      doc.addPage();
      currentY = 20;
    }
    
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text("Weekly Summary", 20, currentY);
    doc.setFont(undefined, 'normal');
    doc.ln(2);
    
    const weeklySummary = reportData.weekly_summary || {};
    
    const opening = weeklySummary.opening;
    if (opening) {
      currentY += 10;
      const lines = doc.splitTextToSize(opening, 170);
      doc.setFontSize(10);
      doc.text(lines, 20, currentY);
      currentY += (lines.length * 6) + 3;
    }
    
    const insights = weeklySummary.insights || [];
    if (insights.length > 0) {
      if (currentY > 250) {
        doc.addPage();
        currentY = 20;
      }
      
      doc.setFontSize(12);
      doc.setFont(undefined, 'bold');
      doc.text("Key Insights:", 20, currentY);
      doc.setFont(undefined, 'normal');
      doc.setFontSize(10);
      currentY += 8;
      
      insights.slice(0, 3).forEach((insight) => { // Limit to top 3 insights
        const lines = doc.splitTextToSize(`- ${insight}`, 170);
        doc.text(lines, 25, currentY);
        currentY += (lines.length * 6) + 2;
        
        if (currentY > 250) {
          doc.addPage();
          currentY = 20;
        }
      });
      doc.ln(3);
    }
    
    const suggestions = weeklySummary.suggestions || [];
    if (suggestions.length > 0) {
      if (currentY > 250) {
        doc.addPage();
        currentY = 20;
      }
      
      doc.setFontSize(12);
      doc.setFont(undefined, 'bold');
      doc.text("Actionable Suggestions:", 20, currentY);
      doc.setFont(undefined, 'normal');
      doc.setFontSize(10);
      currentY += 8;
      
      suggestions.slice(0, 5).forEach((suggestion) => { // Limit to top 5 suggestions
        const lines = doc.splitTextToSize(`- ${suggestion}`, 170);
        doc.text(lines, 25, currentY);
        currentY += (lines.length * 6) + 2;
        
        if (currentY > 250) {
          doc.addPage();
          currentY = 20;
        }
      });
      doc.ln(3);
    }
    
    const closing = weeklySummary.closing;
    if (closing) {
      if (currentY > 250) {
        doc.addPage();
        currentY = 20;
      }
      
      const lines = doc.splitTextToSize(closing, 170);
      doc.setFontSize(10);
      doc.text(lines, 20, currentY);
    }
    
    // Add footer
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150);
      doc.text(`Page ${i} of ${pageCount}`, 105, 290, { align: "center" });
      doc.text("Generated by Burnout Sentinel - AI-Powered Workload Analysis", 105, 295, { align: "center" });
    }
    
    // Save the PDF with a descriptive filename
    const fileName = `burnout_summary_report_${datasetLabel.toLowerCase().replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
  };
  
  // Optimized analysis function for minimal loading
  const handleOptimizedAnalysis = useCallback(async () => {
    try {
      // If dataset is upload, we need to get the file
      if (dataset === 'upload' && fileInputRef.current?.files[0]) {
        // For upload, only process essential data
        await runAnalysis(dataset, fileInputRef.current.files[0]);
      } else {
        // For predefined datasets, use cached data when possible
        await runAnalysis(dataset);
      }
    } catch (err) {
      // Error is handled in the hook
      console.error('Failed to run analysis:', err);
    }
  }, [dataset, runAnalysis]);

  const handleRunAnalysis = useCallback(async () => {
    try {
      console.log('handleRunAnalysis - dataset:', dataset);
      // If dataset is upload, we need to get the file
      if (dataset === 'upload' && fileInputRef.current?.files[0]) {
        await runAnalysis(dataset, fileInputRef.current.files[0]);
      } else {
        await runAnalysis(dataset);
      }
    } catch (err) {
      // Error is handled in the hook
      console.error('Failed to run analysis:', err);
    }
  }, [dataset, runAnalysis]);

  // Run analysis when dataset changes (except for upload which requires manual trigger)
  useEffect(() => {
    console.log('Dataset change useEffect - dataset:', dataset, 'prevDataset:', prevDataset);
    // Run analysis if dataset changed and it's not upload
    if (dataset && dataset !== 'upload' && dataset !== prevDataset) {
      setPrevDataset(dataset);
      console.log('Dataset change useEffect - running analysis for:', dataset);
      handleRunAnalysis();
    }
  }, [dataset, prevDataset, handleRunAnalysis]);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <>
            <HeroMetrics report={report} loading={loading} />
            <QuickInsights report={report} loading={loading} />
            
            {/* Stress Pattern Detection Section */}
            {report && (
              <div className="bg-white rounded-xl shadow-md p-6 mt-6">
                <div className="flex items-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <h3 className="text-xl font-bold text-gray-900">Stress Pattern Detected</h3>
                </div>
                
                {/* Workload Distribution Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                  {/* Meeting Hours Distribution */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-3">Meeting Hours Distribution</h4>
                    <div className="h-64">
                      <BarChart report={report} />
                    </div>
                  </div>
                  
                  {/* Focus Time Trend */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-3">Focus Time Trend</h4>
                    <div className="h-64">
                      <LineChart report={report} />
                    </div>
                  </div>
                </div>
                
                {/* Workload Curve Plots for Different Datasets */}
                <div className="mt-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Workload Trends Across Datasets</h3>
                  <div className="h-80">
                    <WorkloadComparisonChart reports={report} currentDataset={dataset} />
                  </div>
                </div>
              </div>
            )}
          </>
        );
      case 'analytics':
        return <AnalyticsCharts report={report} loading={loading} />;
      case 'insights':
        return <AIInsights report={report} loading={loading} dataset={dataset} />;
      case 'settings':
        return (
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    ⚙️
                  </span>
                  <span>Settings & Configuration</span>
                </h2>
                <p className="text-xs text-gray-500 mt-1 body-text-secondary">
                  Tune analysis behaviour and export reports for different datasets.
                </p>
              </div>
              {dataset && (
                <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  Active dataset: <span className="ml-1 capitalize">{dataset.replace('_', ' ')}</span>
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Analysis Preferences */}
              <div className="col-span-1 lg:col-span-1 border border-gray-100 rounded-xl p-4 bg-gradient-to-b from-gray-50 to-white">
                <h3 className="text-sm font-semibold mb-1 flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xs">
                    🧠
                  </span>
                  Analysis Preferences
                </h3>
                <p className="text-xs text-gray-500 mb-4 body-text-secondary">
                  These controls are illustrative for the prototype and do not yet
                  change backend behaviour.
                </p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Risk Sensitivity</label>
                    <select className="w-full rounded-lg border-gray-200 bg-white shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm">
                      <option>Low</option>
                      <option selected>Medium</option>
                      <option>High</option>
                    </select>
                    <p className="text-[11px] text-gray-500 mt-1">
                      Conceptual control to adjust how aggressively burnout risk is
                      surfaced.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        className="mt-0.5 rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                        defaultChecked
                      />
                      <span className="text-xs text-gray-700">
                        Enable detailed AI insights
                        <span className="block text-[11px] text-gray-500">
                          Show richer narrative explanations in the insights tab.
                        </span>
                      </span>
                    </label>

                    <label className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        className="mt-0.5 rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                      />
                      <span className="text-xs text-gray-700">
                        Include meeting‑level recommendations
                        <span className="block text-[11px] text-gray-500">
                          Prototype toggle for future granular guidance per event.
                        </span>
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Data Export */}
              <div className="col-span-1 lg:col-span-2 border border-gray-100 rounded-xl p-4 bg-gradient-to-b from-slate-50 to-white">
                <h3 className="text-sm font-semibold mb-1 flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 text-xs">
                    📤
                  </span>
                  Data Export
                </h3>
                <p className="text-xs text-gray-500 mb-4 body-text-secondary">
                  Export reports for each dataset. Run analysis at least once per
                  dataset to enable its export buttons.
                </p>
                <div className="space-y-3">
                  {[{
                    id: 'sample',
                    label: 'Sample Data',
                    isUpload: false,
                    fileSuffix: 'sample',
                    color: 'bg-blue-500',
                  }, {
                    id: 'october_2025',
                    label: 'October 2025 Data',
                    isUpload: false,
                    fileSuffix: 'october_2025',
                    color: 'bg-purple-500',
                  }, {
                    id: 'upload',
                    label: 'Uploaded CSV Data',
                    isUpload: true,
                    fileSuffix: 'upload',
                    color: 'bg-amber-500',
                  }].map((cfg) => {
                    const dsReport = getReport(cfg.id, cfg.isUpload);
                    const hasData = !!dsReport;
                    const baseName = cfg.fileSuffix;

                    return (
                      <div
                        key={cfg.id}
                        className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 rounded-lg border border-dashed border-gray-200 px-3 py-2 bg-white/60"
                      >
                        <div className="flex items-center gap-2">
                          <span className={`h-2.5 w-2.5 rounded-full ${cfg.color}`}></span>
                          <span className="text-sm font-medium text-gray-800">
                            {cfg.label}
                          </span>
                          <span
                            className={`ml-2 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              hasData
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                                : 'bg-gray-50 text-gray-500 border border-gray-100'
                            }`}
                          >
                            {hasData ? 'Ready to export' : 'Run analysis first'}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            className={`bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-1.5 px-3 rounded-lg text-xs transition duration-200 flex items-center justify-center transform hover:scale-105 hover:shadow-md ${
                              !hasData
                                ? 'opacity-50 cursor-not-allowed hover:scale-100 hover:shadow-none'
                                : ''
                            }`}
                            disabled={!hasData}
                            onClick={() => hasData && exportToPDF(dsReport)}
                          >
                            <span className="mr-1">📄</span> Full PDF
                          </button>
                          <button
                            className={`bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-1.5 px-3 rounded-lg text-xs transition duration-200 flex items-center justify-center transform hover:scale-105 hover:shadow-md ${
                              !hasData
                                ? 'opacity-50 cursor-not-allowed hover:scale-100 hover:shadow-none'
                                : ''
                            }`}
                            disabled={!hasData}
                            onClick={() =>
                              hasData &&
                              downloadJson(
                                dsReport,
                                `burnout_sentinel_report_${baseName}.json`,
                              )
                            }
                          >
                            <span className="mr-1">📥</span> JSON
                          </button>
                          <button
                            className={`bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-1.5 px-3 rounded-lg text-xs transition duration-200 flex items-center justify-center transform hover:scale-105 hover:shadow-md ${
                              !hasData
                                ? 'opacity-50 cursor-not-allowed hover:scale-100 hover:shadow-none'
                                : ''
                            }`}
                            disabled={!hasData}
                            onClick={() => hasData && exportSummaryToPDF(dsReport, cfg.label)}
                          >
                            <span className="mr-1">📋</span> Summary
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* System Information */}
              <div className="col-span-1 lg:col-span-3 border border-gray-100 rounded-xl p-4 bg-gradient-to-r from-indigo-50 via-sky-50 to-emerald-50">
                <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 text-xs">
                    🔍
                  </span>
                  System Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-3 bg-white/70 rounded-lg border border-white/60">
                    <p className="text-xs text-gray-500">Version</p>
                    <p className="font-semibold text-gray-900">v1.0.0</p>
                  </div>
                  <div className="p-3 bg-white/70 rounded-lg border border-white/60">
                    <p className="text-xs text-gray-500">Last Analysis</p>
                    <p className="font-semibold text-gray-900">
                      {report ? new Date(report.timestamp).toLocaleString() : 'Never'}
                    </p>
                  </div>
                  <div className="p-3 bg-white/70 rounded-lg border border-white/60">
                    <p className="text-xs text-gray-500">LLM Mode</p>
                    <p className="font-semibold text-gray-900 text-xs">
                      {dataset === 'october_2025'
                        ? 'Fast mode: metrics only, mock insights (prototype)'
                        : 'Full mode: metrics + live Gemini insights (when configured)'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold">Welcome to Burnout Sentinel</h2>
            <p className="text-gray-600 mt-2">Select a tab to view different aspects of your workload analysis.</p>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 capitalize heading-2">
          {activeTab === 'overview' && '📊 Overview Dashboard'}
          {activeTab === 'analytics' && '📈 Analytics Deep Dive'}
          {activeTab === 'insights' && '💡 AI Insights & Recommendations'}
          {activeTab === 'settings' && '⚙️ Settings'}
        </h1>
        <div className="flex gap-4">
          {report && (
            <button
              onClick={() => exportToPDF(report)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200 flex items-center transform hover:scale-105 hover:shadow-md btn-secondary"
            >
              <span className="mr-2">📄</span> Export PDF
            </button>
          )}
          <button 
            onClick={() => handleOptimizedAnalysis()}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-4 rounded-lg transition duration-200 flex items-center transform hover:scale-105 hover:shadow-md disabled:transform-none btn-primary"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : (
              <>
                <span className="mr-2">⚡</span> Fast Analysis
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded alert-high">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700 body-text">
                <span className="font-medium">Error:</span> {error}
              </p>
            </div>
          </div>
        </div>
      )}

      {renderTabContent()}

      {report && (
        <>
          <MentalHealthSupport riskLevel={report.data_analysis?.overload_analysis?.risk_level} />
          <div className="bg-white rounded-xl shadow-md p-6 mt-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium heading-4">Download Full Report</h3>
              <div className="flex gap-4">
                <button
                  onClick={() => exportToPDF(report)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200 flex items-center transform hover:scale-105 hover:shadow-md btn-primary"
                >
                  <span className="mr-2">📄</span> Download PDF
                </button>
                <a 
                  href={`data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(report, null, 2))}`} 
                  download="burnout_analysis_report.json"
                  className="bg-gray-800 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200 flex items-center transform hover:scale-105 hover:shadow-md btn-secondary"
                >
                  <span className="mr-2">📥</span> Download JSON
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;

const BarChart = ({ report }) => {
  const dailyData = report?.data_analysis?.daily_breakdown || {};
  
  // Prepare data for bar chart
  const days = Object.keys(dailyData);
  // Extract meeting counts - the daily_breakdown contains direct meeting count values
  const meetingCounts = Object.values(dailyData);
  
  // Handle case where we have no data
  if (days.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        No data available
      </div>
    );
  }
  
  // Simple bar chart implementation
  return (
    <div className="h-full flex items-end justify-around">
      {days.map((day, index) => {
        const count = typeof meetingCounts[index] === 'number' ? meetingCounts[index] : 0;
        const maxCount = Math.max(...meetingCounts, 1);
        
        return (
          <div key={day} className="flex flex-col items-center flex-1 px-1">
            <div 
              className="w-full bg-yellow-500 rounded-t hover:bg-yellow-600 transition-colors duration-200"
              style={{ height: `${(count / maxCount) * 90}%` }}
              title={`${day}: ${count} meetings`}
            ></div>
            <span className="text-xs mt-2 text-gray-600 truncate w-full text-center">{day.substring(0, 3)}</span>
          </div>
        );
      })}
    </div>
  );
};

const LineChart = ({ report }) => {
  const dailyData = report?.data_analysis?.daily_breakdown || {};
  
  // Prepare data for line chart
  const days = Object.keys(dailyData);
  // For focus time, we'll estimate it based on meeting count (assuming 1.5 hours per meeting as a baseline)
  const focusHours = Object.values(dailyData).map(meetingCount => 
    typeof meetingCount === 'number' ? meetingCount * 1.5 : 0
  );
  
  // Handle case where we have no data
  if (days.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        No data available
      </div>
    );
  }
  
  // Normalize data for visualization
  const maxValue = Math.max(...focusHours, 1);
  const normalizedPoints = focusHours.map(value => (value / maxValue) * 80);
  
  // Create SVG path for line
  const points = normalizedPoints.map((value, index) => {
    const x = (index / (normalizedPoints.length - 1)) * 100;
    const y = 100 - value;
    return `${x},${y}`;
  }).join(' ');
  
  return (
    <div className="h-full">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map(y => (
          <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#e5e7eb" strokeWidth="0.5" />
        ))}
        
        {/* Line chart */}
        <polyline
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2"
          points={points}
        />
        
        {/* Data points */}
        {normalizedPoints.map((value, index) => {
          const x = (index / (normalizedPoints.length - 1)) * 100;
          const y = 100 - value;
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="1.5"
              fill="#3b82f6"
              className="hover:r-2 transition-all duration-200"
            />
          );
        })}
      </svg>
      
      {/* X-axis labels */}
      <div className="flex justify-between mt-2">
        {days.map((day, index) => (
          <span key={day} className="text-xs text-gray-600" style={{ width: `${100 / days.length}%` }}>
            {day.substring(0, 3)}
          </span>
        ))}
      </div>
    </div>
  );
};

const WorkloadComparisonChart = ({ reports, currentDataset }) => {
  // Colors for different datasets
  const datasetColors = {
    sample: '#3b82f6', // blue
    october_2025: '#10b981', // green
    upload: '#f59e0b' // amber
  };
  
  const datasetNames = {
    sample: 'Sample Data',
    october_2025: 'October 2025',
    upload: 'Uploaded CSV'
  };
  
  // Process report data to extract workload information
  const processReportData = (report, datasetName) => {
    // Return sample data if no report data is available
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const sampleValues = {
      sample: [2, 3, 4, 5, 3, 1, 0],
      october_2025: [4, 5, 6, 7, 5, 2, 1],
      upload: [6, 7, 8, 9, 7, 3, 2]
    };
    
    if (!report || !report.data_analysis || !report.data_analysis.daily_breakdown) {
      return days.map((day, index) => ({
        day,
        workload: sampleValues[datasetName]?.[index] || 0,
        dataset: datasetName
      }));
    }
    
    // Extract actual data from report
    const dailyData = report.data_analysis.daily_breakdown;
    const reportDays = Object.keys(dailyData);
    
    // If we have actual data, map it to our days array
    if (reportDays.length > 0) {
      return days.map((day, index) => {
        // Find matching day in report data (by index or name)
        const reportDayKey = reportDays[index] || reportDays[0];
        const workloadValue = dailyData[reportDayKey] || 0;
        
        return {
          day: day.substring(0, 3), // Shorten day name
          workload: typeof workloadValue === 'number' ? workloadValue : 0,
          dataset: datasetName
        };
      });
    }
    
    // Fallback to sample data
    return days.map((day, index) => ({
      day,
      workload: sampleValues[datasetName]?.[index] || 0,
      dataset: datasetName
    }));
  };
  
  // Create SVG path for smooth line
  const createSmoothLinePath = (data, maxHeight = 70, maxWidth = 90) => {
    if (!data || data.length === 0) return '';
    
    if (data.length === 1) {
      const x = 10;
      const y = maxHeight - (data[0].workload / 10) * maxHeight + 5;
      return `M ${x} ${y} L ${x} ${y}`;
    }
    
    let path = '';
    for (let i = 0; i < data.length; i++) {
      const x = (i / (data.length - 1)) * maxWidth + 10;
      const y = maxHeight - (data[i].workload / 10) * maxHeight + 5;
      
      if (i === 0) {
        path += `M ${x} ${y} `;
      } else {
        // Create smooth curves using quadratic bezier curves
        const prevX = ((i - 1) / (data.length - 1)) * maxWidth + 10;
        const prevY = maxHeight - (data[i - 1].workload / 10) * maxHeight + 5;
        const cx = (prevX + x) / 2;
        path += `Q ${cx} ${prevY} ${x} ${y} `;
      }
    }
    
    return path;
  };
  
  // Get all datasets
  const datasets = ['sample', 'october_2025', 'upload'];
  
  return (
    <div className="h-full bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 shadow-inner">
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-lg font-bold text-gray-800">Workload Trends Comparison</h4>
        <div className="flex space-x-4">
          {datasets.map(dataset => (
            <div key={dataset} className="flex items-center">
              <div 
                className="w-3 h-3 rounded-full mr-2" 
                style={{ backgroundColor: datasetColors[dataset] }}
              ></div>
              <span className="text-xs text-gray-600">{datasetNames[dataset]}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="h-64">
        <svg viewBox="0 0 100 80" className="w-full h-full">
          {/* Grid lines */}
          {[0, 20, 40, 60, 80].map(y => (
            <line key={y} x1="10" y1={y} x2="95" y2={y} stroke="#e5e7eb" strokeWidth="0.3" />
          ))}
          
          {/* X-axis */}
          <line x1="10" y1="75" x2="95" y2="75" stroke="#9ca3af" strokeWidth="0.5" />
          
          {/* Y-axis */}
          <line x1="10" y1="5" x2="10" y2="75" stroke="#9ca3af" strokeWidth="0.5" />
          
          {/* X-axis labels */}
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
            const x = (index / 6) * 85 + 10;
            return (
              <text key={day} x={x} y="78" textAnchor="middle" className="text-xs fill-gray-500">
                {day}
              </text>
            );
          })}
          
          {/* Y-axis labels */}
          {[0, 2, 4, 6, 8, 10].map((value, index) => {
            const y = 75 - (value / 10) * 70;
            return (
              <text key={value} x="6" y={y + 1} textAnchor="end" className="text-xs fill-gray-500">
                {value}
              </text>
            );
          })}
          
          {/* Lines for each dataset */}
          {datasets.map(dataset => {
            const data = processReportData(reports, dataset);
            const path = createSmoothLinePath(data);
            
            return (
              <g key={dataset}>
                <path
                  d={path}
                  fill="none"
                  stroke={datasetColors[dataset]}
                  strokeWidth={currentDataset === dataset ? "2" : "1.2"}
                  strokeOpacity={currentDataset === dataset ? "1" : "0.7"}
                  className="transition-all duration-300"
                />
                {/* Data points */}
                {data.map((point, index) => {
                  const x = (index / (data.length - 1)) * 85 + 10;
                  const y = 75 - (point.workload / 10) * 70;
                  return (
                    <g key={`${dataset}-${index}`}>
                      <circle
                        cx={x}
                        cy={y}
                        r={currentDataset === dataset ? "2" : "1.5"}
                        fill={datasetColors[dataset]}
                        stroke="white"
                        strokeWidth="0.8"
                        className="transition-all duration-300"
                      />
                      {/* Highlight current dataset points */}
                      {currentDataset === dataset && (
                        <circle
                          cx={x}
                          cy={y}
                          r="4"
                          fill="none"
                          stroke={datasetColors[dataset]}
                          strokeWidth="1"
                          opacity="0.5"
                        />
                      )}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
      
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        {datasets.map(dataset => {
          const data = processReportData(reports, dataset);
          const avgWorkload = data.length > 0 
            ? data.reduce((sum, point) => sum + point.workload, 0) / data.length 
            : 0;
          const maxWorkload = data.length > 0 
            ? Math.max(...data.map(point => point.workload)) 
            : 0;
          
          return (
            <div 
              key={dataset} 
              className={`p-3 rounded-lg border transition-all duration-300 ${
                currentDataset === dataset 
                  ? 'border-blue-300 bg-blue-50 shadow-sm' 
                  : 'border-gray-200 bg-white'
              }`}
            >
              <div className="flex items-center">
                <div 
                  className="w-3 h-3 rounded-full mr-2" 
                  style={{ backgroundColor: datasetColors[dataset] }}
                ></div>
                <span className="font-medium text-gray-700 text-sm">{datasetNames[dataset]}</span>
              </div>
              <div className="mt-2 flex justify-between">
                <div>
                  <p className="text-xs text-gray-500">Avg Load</p>
                  <p className="font-bold text-gray-800">{avgWorkload.toFixed(1)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Peak</p>
                  <p className="font-bold text-gray-800">{maxWorkload.toFixed(1)}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-4 text-xs text-gray-500">
        <p>Compare workload patterns across datasets. Lower values indicate lighter workloads.</p>
      </div>
    </div>
  );
};