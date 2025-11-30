import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const MentalHealthSupport = ({ riskLevel }) => {
  console.log('MentalHealthSupport render - riskLevel:', riskLevel);
  const [showBanner, setShowBanner] = useState(false);

  // Show banner when high burnout risk is detected
  useEffect(() => {
    if (riskLevel && (riskLevel === 'High' || riskLevel === 'high')) {
      setShowBanner(true);
    }
  }, [riskLevel]);

  const crisisResources = [
    {
      name: "National Suicide Prevention Lifeline",
      phone: "988",
      description: "24/7 support for people in distress",
      isEmergency: true
    },
    {
      name: "Crisis Text Line",
      text: "Text HOME to 741741",
      description: "24/7 crisis support via text message",
      isEmergency: true
    },
    {
      name: "Emergency Services",
      phone: "911",
      description: "Immediate emergency assistance",
      isEmergency: true
    }
  ];

  const professionalResources = [
    {
      name: "OSHA - Workplace Safety & Health",
      url: "https://www.osha.gov/workstress",
      description: "Government guidelines on workplace stress"
    },
    {
      name: "CDC - Workplace Health",
      url: "https://www.cdc.gov/niosh/topics/stress",
      description: "Research and recommendations on work-related stress"
    },
    {
      name: "Mental Health America",
      url: "https://www.mhanational.org",
      description: "Mental health advocacy and resources"
    },
    {
      name: "American Psychological Association",
      url: "https://www.apa.org/topics/workplace-stress",
      description: "Professional resources on workplace stress"
    }
  ];

  const closeBanner = () => {
    setShowBanner(false);
  };

  return (
    <>
      {/* Context-Aware Support Banner */}
      {showBanner && (
        <motion.div 
          className="fixed top-20 left-0 right-0 z-40 bg-red-50 border-l-4 border-red-500 p-4 shadow-lg"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <h3 className="text-lg font-bold text-red-800">High Burnout Risk Detected</h3>
                </div>
                <p className="mt-2 text-red-700">
                  Our analysis indicates concerning stress patterns in your workload. Please prioritize self-care and consider reaching out for professional support.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {crisisResources.slice(0, 2).map((resource, index) => (
                    <div key={index} className="bg-white p-2 rounded-lg shadow">
                      <p className="font-medium text-gray-900">{resource.name}</p>
                      <p className="text-sm text-gray-600">
                        {resource.phone ? `Call ${resource.phone}` : resource.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <button 
                onClick={closeBanner}
                className="text-red-500 hover:text-red-700 ml-4"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Crisis Resources Section */}
      <div className="bg-white rounded-xl shadow-md p-6 mt-6">
        <div className="flex items-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <h3 className="text-lg font-medium heading-4">Mental Health & Crisis Resources</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {crisisResources.map((resource, index) => (
            <motion.div 
              key={index}
              className={`p-4 rounded-lg border-l-4 ${resource.isEmergency ? 'bg-red-50 border-red-500' : 'bg-blue-50 border-blue-500'}`}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <h4 className="font-medium text-gray-900">{resource.name}</h4>
              <p className="mt-1 text-sm">
                {resource.phone ? (
                  <span className="font-medium">Call {resource.phone}</span>
                ) : (
                  <span className="font-medium">{resource.text}</span>
                )}
              </p>
              <p className="mt-2 text-sm text-gray-600">{resource.description}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-6">
          <h4 className="font-medium text-gray-900 mb-3">Professional Resources</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {professionalResources.map((resource, index) => (
              <motion.a
                key={index}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <h5 className="font-medium text-blue-700">{resource.name}</h5>
                <p className="mt-1 text-sm text-gray-600">{resource.description}</p>
              </motion.a>
            ))}
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <div className="flex">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <p className="text-sm text-yellow-700">
              <span className="font-medium">Disclaimer:</span> This information is provided for educational and informational purposes only. 
              It is not intended as a substitute for professional medical advice, diagnosis, or treatment. 
              Always seek the advice of your physician or qualified mental health provider with any questions you may have regarding a medical condition.
              If you are in a crisis or contemplating suicide, call 988 immediately.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default MentalHealthSupport;