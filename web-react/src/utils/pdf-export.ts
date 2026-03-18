import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const exportToPDF = (reportData: any) => {
  console.log("🚀 Starting PDF Export Process...", reportData);
  if (!reportData) {
    console.error("❌ No report data available for export.");
    return;
  }

  try {
    const doc = new jsPDF();
    console.log("✅ jsPDF instance created successfully.");
    
    // Add title
    doc.setFontSize(22);
    doc.text("Burnout Sentinel Analysis Report", 105, 20, { align: "center" });
    
    // Add subtitle
    doc.setFontSize(16);
    doc.setTextColor(100);
    doc.text("Comprehensive Workload Analysis", 105, 30, { align: "center" });
    
    // Add timestamp and metadata
    doc.setFontSize(10);
    doc.setTextColor(150);
    const timestamp = reportData.timestamp ? new Date(reportData.timestamp).toLocaleString() : new Date().toLocaleString();
    doc.text(`Generated: ${timestamp}`, 20, 40);
    
    let dataSource = "Sample Data";
    if (reportData.session_id && reportData.session_id.includes("october")) {
      dataSource = "October 2025 Dataset";
    } else if (reportData.session_id && (reportData.session_id.includes("november") || reportData.session_id.includes("upload"))) {
      dataSource = "Uploaded CSV File";
    }
    doc.text(`Data Source: ${dataSource}`, 20, 47);
    doc.text(`Session ID: ${reportData.session_id || "N/A"}`, 20, 54);
    
    // Risk Level
    const riskLevelData = reportData.data_analysis?.overload_analysis || {};
    const riskLevel = riskLevelData.risk_level || "Unknown";
    let riskColor = [59, 130, 246]; // Default Blue
    if (riskLevel.toLowerCase() === "high") riskColor = [220, 38, 38];
    else if (riskLevel.toLowerCase() === "medium") riskColor = [245, 158, 11];
    else if (riskLevel.toLowerCase() === "low") riskColor = [16, 185, 129];
    
    doc.setTextColor(riskColor[0], riskColor[1], riskColor[2]);
    doc.setFontSize(14);
    doc.text(`Overall Risk: ${riskLevel}`, 20, 65);
    doc.setTextColor(0, 0, 0);

    // Section 1: Key Metrics Table
    console.log("📊 Adding Key Metrics table...");
    const metrics = reportData.data_analysis?.metrics || {};
    const tableData = [
      ["Total Meetings", metrics.meeting_count ?? "-"],
      ["Meeting Hours", metrics.total_meeting_hours ?? "-"],
      ["Estimated Focus Time", `${metrics.estimated_focus_time ?? "-"} hours`],
      ["Back-to-back Meetings", metrics.back_to_back_meetings ?? "-"],
      ["After-hours Work", metrics.after_hours_work ?? "-"],
      ["Fragmentation Index", metrics.fragmentation_index ?? "-"],
    ];
    
    autoTable(doc, {
      startY: 75,
      head: [["Metric", "Value"]],
      body: tableData,
      theme: 'grid',
      styles: { fontSize: 10 },
      headStyles: { fillColor: [59, 130, 246] }
    });
    
    let currentY = (doc as any).lastAutoTable.finalY + 15;

    // Section 2: Overload Analysis
    console.log("⚠️ Adding Overload Analysis...");
    const overload = reportData.data_analysis?.overload_analysis || {};
    const warnings = overload.warnings || [];
    if (warnings.length > 0) {
      doc.setFontSize(16);
      doc.text("Overload Analysis Warnings", 20, currentY);
      currentY += 10;
      doc.setFontSize(10);
      warnings.forEach((warning: string) => {
        const lines = doc.splitTextToSize(`- ${warning}`, 170);
        if (currentY + (lines.length * 6) > 280) { doc.addPage(); currentY = 20; }
        doc.text(lines, 25, currentY);
        currentY += (lines.length * 6) + 2;
      });
      currentY += 10;
    }

    // Section 3: AI Insights
    console.log("🤖 Adding AI Insights...");
    if (currentY > 250) { doc.addPage(); currentY = 20; }
    doc.setFontSize(16);
    doc.text("AI Workload Insights", 20, currentY);
    currentY += 10;
    
    const insights = reportData.llm_insights || {};
    const sections = [
      { title: "Detected Patterns:", items: insights.patterns || [] },
      { title: "Identified Risks:", items: insights.risks || [] },
      { title: "Key Observations:", items: insights.observations || [] }
    ];

    sections.forEach(section => {
      if (section.items.length > 0) {
        if (currentY > 260) { doc.addPage(); currentY = 20; }
        doc.setFontSize(12);
        doc.setFont(undefined, 'bold');
        doc.text(section.title, 20, currentY);
        doc.setFont(undefined, 'normal');
        currentY += 7;
        doc.setFontSize(10);
        section.items.forEach((item: string) => {
          const lines = doc.splitTextToSize(`- ${item}`, 170);
          if (currentY + (lines.length * 5) > 280) { doc.addPage(); currentY = 20; }
          doc.text(lines, 25, currentY);
          currentY += (lines.length * 5) + 2;
        });
        currentY += 5;
      }
    });

    // Section 4: Weekly Summary
    console.log("📅 Adding Weekly Summary...");
    if (currentY > 230) { doc.addPage(); currentY = 20; }
    const summary = reportData.weekly_summary || {};
    doc.setFontSize(16);
    doc.text("Weekly Recommendation Summary", 20, currentY);
    currentY += 10;

    if (summary.opening) {
      const lines = doc.splitTextToSize(summary.opening, 170);
      doc.setFontSize(10);
      doc.text(lines, 20, currentY);
      currentY += (lines.length * 6) + 5;
    }

    const subSections = [
      { title: "Key Weekly Insights:", items: summary.insights || [] },
      { title: "Actionable Suggestions:", items: summary.suggestions || [] }
    ];

    subSections.forEach(sub => {
      if (sub.items.length > 0) {
        if (currentY > 260) { doc.addPage(); currentY = 20; }
        doc.setFontSize(12);
        doc.setFont(undefined, 'bold');
        doc.text(sub.title, 20, currentY);
        doc.setFont(undefined, 'normal');
        currentY += 7;
        doc.setFontSize(10);
        sub.items.forEach((item: string) => {
          const lines = doc.splitTextToSize(`- ${item}`, 170);
          if (currentY + (lines.length * 5) > 280) { doc.addPage(); currentY = 20; }
          doc.text(lines, 25, currentY);
          currentY += (lines.length * 5) + 2;
        });
        currentY += 5;
      }
    });

    if (summary.closing) {
      if (currentY > 260) { doc.addPage(); currentY = 20; }
      const lines = doc.splitTextToSize(summary.closing, 170);
      doc.setFontSize(10);
      doc.text(lines, 20, currentY);
    }

    // Final Footer for all pages
    const pageCount = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150);
      doc.text(`Burnout Sentinel - Page ${i} of ${pageCount}`, 105, 290, { align: "center" });
      doc.text("Generated by Burnout Sentinel - AI-Powered Workload Analysis", 105, 295, { align: "center" });
    }

    // Save with dynamic filename
    console.log("💾 Finalizing and saving PDF file...");
    const fileName = `burnout_report_${dataSource.toLowerCase().replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
    console.log("✅ PDF Export Complete!");
  } catch (err) {
    console.error("❌ CRITICAL ERROR in PDF Export:", err);
  }
};
