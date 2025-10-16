import React from 'react';

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <p className="mt-2">{message}</p>
    </div>
  );
};

export default LoadingSpinner;