import React from 'react';
import { FaSpinner } from 'react-icons/fa';

const LoadingSpinner = ({ size = 'md', text = 'Loading...', className = '' }) => {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-3xl'
  };

  return (
    <div className={`flex items-center justify-center space-x-2 ${className}`}>
      <FaSpinner className={`animate-spin ${sizeClasses[size]}`} />
      {text && <span className={sizeClasses[size]}>{text}</span>}
    </div>
  );
};

export default LoadingSpinner;
