import React from 'react';

const LoadingSpinner = ({ 
  size = 'base', 
  className = '',
  color = 'primary',
  ...props 
}) => {
  const sizeClasses = {
    sm: 'loading-sm',
    base: 'loading',
    lg: 'loading-lg'
  };

  const classes = [
    sizeClasses[size],
    className
  ].filter(Boolean).join(' ');

  return (
    <div 
      className={classes}
      role="status"
      aria-label="Loading"
      {...props}
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default LoadingSpinner;

