import { useState, useEffect } from 'react';
import axios from 'axios';
import sampleReport from './weekly_report.json';
import octoberReport from './october_2025_workload_report.json';

const API_BASE = "http://localhost:8000"; // FastAPI server

// Preload static reports for the prototype so Sample and October 2025 are
// available instantly without waiting on the backend.
const STATIC_PRELOADED_REPORTS = {
  sample: sampleReport,
  october_2025: octoberReport,
};

const useAnalysis = () => {
  const [reports, setReports] = useState(STATIC_PRELOADED_REPORTS); // Preload sample + October
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeDataset, setActiveDataset] = useState('sample'); // Track which dataset is currently active

  // Load cached reports from localStorage on initial load
  useEffect(() => {
    const cachedReports = localStorage.getItem('burnout_sentinel_reports');
    if (cachedReports) {
      try {
        const parsedReports = JSON.parse(cachedReports);
        console.log('Loaded cached reports from localStorage:', parsedReports);
        // Merge cached reports on top of preloaded ones (so uploads still work)
        setReports({ ...STATIC_PRELOADED_REPORTS, ...parsedReports });
      } catch (e) {
        console.warn('Failed to parse cached reports');
      }
    }
  }, []);

  const runAnalysis = async (dataset, file = null) => {
    console.log('runAnalysis called with dataset:', dataset, 'file:', file);
    setLoading(true);
    setError(null);
    
    // Set the active dataset
    const cacheKey = file ? 'upload' : dataset;
    setActiveDataset(cacheKey);
    
    try {
      console.log('Cache key:', cacheKey);
      
      // If we already have this report in state, return it immediately
      if (reports[cacheKey]) {
        console.log('Returning cached report from state:', reports[cacheKey]);
        setLoading(false);
        return reports[cacheKey];
      }
      
      // Make API call to get analysis data
      const formData = new FormData();
      formData.append('dataset_choice', dataset);
      
      if (file) {
        formData.append('file', file);
      }
      
      // Set different timeouts based on dataset size
      let timeout = 30000; // Default 30s
      if (dataset === 'october_2025') {
        timeout = 120000; // 120s (2 minutes) for October - large dataset
      }
      // Upload dataset uses default timeout
      
      console.log('Making API request to:', `${API_BASE}/api/analyze`);
      console.log(`Timeout set to: ${timeout}ms (${timeout/1000}s)`);
      console.log('This may take a while for large datasets...');
      
      const response = await axios.post(`${API_BASE}/api/analyze`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: timeout,
        onUploadProgress: (progressEvent) => {
          console.log('Upload progress:', progressEvent);
        },
      });
      
      const newReport = response.data;
      console.log('Received report from API:', newReport);
      
      // Update state with new report
      const updatedReports = { ...reports, [cacheKey]: newReport };
      setReports(updatedReports);
      console.log('Updated reports state:', updatedReports);
      
      // Cache all reports in localStorage
      try {
        console.log('Saving reports to localStorage:', updatedReports);
        localStorage.setItem('burnout_sentinel_reports', JSON.stringify(updatedReports));
      } catch (e) {
        console.warn('Failed to cache reports');
      }
      
      setLoading(false);
      return newReport;
    } catch (err) {
      console.error('Analysis error:', err);
      // Handle timeout specifically
      if (err.code === 'ECONNABORTED' || err.message.includes('timeout')) {
        setError('Analysis is taking longer than expected. The dataset is large and may require additional time. Please wait or try the sample dataset for faster results.');
      } else {
        // More detailed error message
        const errorMessage = err.response?.data?.detail || 
                            err.response?.data?.error || 
                            err.message || 
                            'An error occurred during analysis. Please make sure the backend API server is running.';
        setError(errorMessage);
      }
      setLoading(false);
      throw new Error(errorMessage);
    }
  };

  const reset = () => {
    setReports({});
    setLoading(false);
    setError(null);
  };

  // Get report for specific dataset
  const getReport = (dataset, isUpload = false) => {
    const cacheKey = isUpload ? 'upload' : dataset;
    console.log('getReport called with dataset:', dataset, 'cacheKey:', cacheKey, 'reports:', reports);
    let report = reports[cacheKey] || null;

    // Hard fallback to static reports so Sample and October 2025 always have
    // data available for analytics/insights, even if localStorage/cache is empty.
    if (!report && cacheKey === 'sample') {
      report = sampleReport;
    } else if (!report && cacheKey === 'october_2025') {
      report = octoberReport;
    }

    console.log('getReport returning:', report);
    return report;
  };

  return {
    reports,
    getReport,
    loading,
    error,
    runAnalysis,
    reset,
    activeDataset
  };
};

export default useAnalysis;