import React, { useEffect, useState } from 'react';

const PageLoader = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 100);

    // Hide loader after content loads
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  if (!loading) return null;

  return (
    <div className="page-loader">
      <div className="loader-container">
        {/* Animated Logo */}
        <div className="loader-logo">
          <span className="loader-letter">B</span>
          <span className="loader-letter">O</span>
        </div>
        
        {/* Progress Bar */}
        <div className="loader-progress-container">
          <div className="loader-progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
        
        {/* Loading Text */}
        <div className="loader-text">
          <span className="loader-message">Loading</span>
          <span className="loader-dots">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </div>
        
        {/* Percentage */}
        <div className="loader-percentage">{progress}%</div>
      </div>
    </div>
  );
};

export default PageLoader;