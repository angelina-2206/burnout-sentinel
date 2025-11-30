import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Add reduced motion support
const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const addAnimationClass = () => {
  if (mediaQuery.matches) {
    document.documentElement.classList.add('reduce-motion');
  } else {
    document.documentElement.classList.remove('reduce-motion');
  }
};

// Set initial state
addAnimationClass();

// Listen for changes
mediaQuery.addEventListener('change', addAnimationClass);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)