import React from 'react';
import { Spinner } from 'react-bootstrap';

const LoadingSpinner = ({ size = 'lg', text = 'Loading...' }) => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <Spinner 
        animation="border" 
        variant="danger" 
        size={size}
        style={{ width: '3rem', height: '3rem' }}
      />
      <p className="text-white mt-3">{text}</p>
    </div>
  );
};

export default LoadingSpinner;
