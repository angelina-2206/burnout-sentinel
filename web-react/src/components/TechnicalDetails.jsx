import React from 'react';
import { motion } from 'framer-motion';

const TechnicalDetails = ({ report, loading }) => {
  console.log('TechnicalDetails render - report:', report, 'loading:', loading);
  
  if (loading) {
    return (
      <div className="space-y-6">
        <motion.div 
          className="bg-white rounded-xl shadow-md p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div 
            className="h-6 bg-gray-200 rounded w-1/4 mb-4"
            initial={{ width: 0 }}
            animate={{ width: '25%' }}
            transition={{ duration: 0.5 }}
          ></motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <motion.div 
                key={i} 
                className="h-4 bg-gray-200 rounded"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
              ></motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div 
          className="bg-white rounded-xl shadow-md p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <motion.div 
            className="h-6 bg-gray-200 rounded w-1/4 mb-4"
            initial={{ width: 0 }}
            animate={{ width: '25%' }}
            transition={{ duration: 0.5, delay: 0.2 }}
          ></motion.div>
          <motion.div 
            className="h-64 bg-gray-100 rounded"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 256 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          ></motion.div>
        </motion.div>
      </div>
    );
  }

  if (!report) {
    return (
      <motion.div 
        className="bg-white rounded-xl shadow-md p-8 text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <h3 className="text-xl font-medium text-gray-700 mb-2 heading-3">No Technical Details</h3>
        <p className="text-gray-500 body-text">Run an analysis to see technical implementation details</p>
      </motion.div>
    );
  }

  const sessionId = report.session_id || "-";
  const timestamp = report.timestamp || "-";
  const concepts = report.concepts_demonstrated || [];

  return (
    <motion.div 
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-300"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        whileHover={{ y: -5 }}
      >
        <h3 className="text-lg font-medium mb-4 heading-4">📋 Metadata</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div 
            className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <p className="text-sm text-gray-600 body-text-secondary">Session ID</p>
            <p className="font-mono text-gray-900 body-text">{sessionId}</p>
          </motion.div>
          <motion.div 
            className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            <p className="text-sm text-gray-600 body-text-secondary">Analysis Timestamp</p>
            <p className="font-mono text-gray-900 body-text">{timestamp}</p>
          </motion.div>
        </div>
      </motion.div>

      <motion.div 
        className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-300"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        whileHover={{ y: -5 }}
      >
        <h3 className="text-lg font-medium mb-4 heading-4">🧠 Capstone Concepts Demonstrated</h3>
        <div className="flex flex-wrap gap-2">
          {concepts.map((concept, index) => (
            <motion.span 
              key={index}
              className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full cursor-pointer hover:bg-blue-200 transition-colors duration-200 info-highlight"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2, delay: index * 0.05 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {concept}
            </motion.span>
          ))}
        </div>
      </motion.div>

      <motion.div 
        className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-300"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        whileHover={{ y: -5 }}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium heading-4">🛠️ Raw Analysis Report</h3>
          <motion.button 
            onClick={() => navigator.clipboard.writeText(JSON.stringify(report, null, 2))}
            className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-lg transition transform hover:scale-105 btn-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Copy to Clipboard
          </motion.button>
        </div>
        <pre className="bg-gray-900 text-gray-200 p-4 rounded-lg overflow-x-auto text-sm">
          {JSON.stringify(report, null, 2)}
        </pre>
      </motion.div>
    </motion.div>
  );
};

export default TechnicalDetails;