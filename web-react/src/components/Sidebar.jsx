import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

const Sidebar = ({ activeTab, setActiveTab, dataset, setDataset, fileInputRef }) => {
  const [showUpload, setShowUpload] = useState(false);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'insights', label: 'AI Insights', icon: '💡' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  const datasetOptions = [
    { id: 'sample', label: 'Sample Data' },
    { id: 'october_2025', label: 'October 2025 Data' },
    { id: 'upload', label: 'Upload CSV' },
  ];

  const handleDatasetChange = (value) => {
    setDataset(value);
    if (value === 'upload') {
      setShowUpload(true);
    } else {
      setShowUpload(false);
    }
  };

  return (
    <aside className="bg-white border-r border-gray-200 p-6 h-full overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4 heading-4">Control Panel</h2>
        <nav className="space-y-2">
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition duration-200 ${
                activeTab === item.id
                  ? 'bg-blue-800 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </motion.button>
          ))}
        </nav>
      </div>

      <div className="border-t border-gray-200 pt-6">
        <h3 className="font-medium mb-2 heading-4">Dataset Selection</h3>
        {dataset === 'october_2025' && (
          <p className="text-xs text-amber-600 mb-2 body-text-secondary">
            October 2025 runs in fast mode for this prototype: metrics come from the full
            dataset, while AI insights use pre-generated templates to keep loading time low.
          </p>
        )}
        <div className="space-y-3">
          {datasetOptions.map((option, index) => (
            <motion.label 
              key={option.id} 
              className="flex items-center space-x-3 cursor-pointer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ x: 5 }}
            >
              <input
                type="radio"
                name="dataset"
                value={option.id}
                checked={dataset === option.id}
                onChange={(e) => handleDatasetChange(e.target.value)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-gray-700 body-text">{option.label}</span>
            </motion.label>
          ))}
        </div>

        {showUpload && (
          <motion.div 
            className="mt-4 p-4 bg-gray-50 rounded-lg"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-lg file:border-0
                file:text-sm file:font-medium
                file:bg-blue-50 file:text-blue-700
                hover:file:bg-blue-100
                transition duration-200"
            />
            <p className="text-xs text-gray-500 mt-2 body-text-secondary">
              CSV with: start_time, end_time, title, description, duration_minutes, is_work_hours
            </p>
          </motion.div>
        )}
      </div>

      <motion.div 
        className="mt-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <motion.button 
          onClick={() => {
            // Trigger analysis in the Dashboard component
            // The Dashboard will automatically run analysis when dataset changes
          }}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center transform hover:scale-105 hover:shadow-md btn-primary"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="mr-2">🚀</span> Run Analysis
        </motion.button>
        <div className="mt-3 text-sm text-gray-500 text-center body-text-secondary">
          Select a dataset and click to analyze
        </div>
      </motion.div>
    </aside>
  );
};

export default Sidebar;