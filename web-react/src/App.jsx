import React, { useState, useRef, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [dataset, setDataset] = useState('sample');
  const fileInputRef = useRef(null);

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  console.log('App render - activeTab:', activeTab, 'dataset:', dataset);
  
  // Run initial analysis when component mounts
  useEffect(() => {
    console.log('App mounted - initial dataset:', dataset);
  }, []);

  return (
    <div className="app">
      <Header />
      <div className="app-layout">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          dataset={dataset}
          setDataset={setDataset}
          fileInputRef={fileInputRef}
        />
        <main className="main-content" role="main">
          <Dashboard activeTab={activeTab} dataset={dataset} fileInputRef={fileInputRef} />
        </main>
      </div>
    </div>
  );
}

export default App;