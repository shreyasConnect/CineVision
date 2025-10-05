import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { FaUser, FaClock, FaSignOutAlt, FaInfoCircle } from 'react-icons/fa';
import sessionService from '../../services/sessionService';

const SessionStatus = () => {
  const [sessionInfo, setSessionInfo] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      const info = sessionService.getSessionInfo();
      setSessionInfo(info);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    // Update session info every minute
    const interval = setInterval(() => {
      if (isAuthenticated) {
        const info = sessionService.getSessionInfo();
        setSessionInfo(info);
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [isAuthenticated]);

  if (!isAuthenticated || !sessionInfo) {
    return null;
  }

  const formatTimeRemaining = (milliseconds) => {
    const hours = Math.floor(milliseconds / (1000 * 60 * 60));
    const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  const timeRemaining = sessionInfo.timeRemaining > 0 ? formatTimeRemaining(sessionInfo.timeRemaining) : 'Expired';

  return (
    <div className="session-status position-fixed" style={{ top: '80px', right: '20px', zIndex: 1050 }}>
      <div className="card bg-dark border-secondary" style={{ width: '300px' }}>
        <div className="card-header d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center">
            <FaUser className="text-primary me-2" />
            <span className="text-white">{user?.username}</span>
          </div>
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={() => setShowDetails(!showDetails)}
          >
            <FaInfoCircle />
          </button>
        </div>
        
        {showDetails && (
          <div className="card-body">
            <div className="mb-2">
              <small className="text-muted">Session Time Remaining:</small>
              <div className="d-flex align-items-center">
                <FaClock className="text-warning me-2" />
                <span className="text-white">{timeRemaining}</span>
              </div>
            </div>
            
            <div className="mb-2">
              <small className="text-muted">Last Activity:</small>
              <div className="text-white small">{sessionInfo.lastActivity}</div>
            </div>
            
            <div className="mb-3">
              <small className="text-muted">Session Created:</small>
              <div className="text-white small">{sessionInfo.createdAt}</div>
            </div>
            
            <div className="d-flex justify-content-between">
              <button
                className="btn btn-sm btn-outline-primary"
                onClick={() => sessionService.refreshSession()}
              >
                Refresh Session
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => sessionService.clearSession()}
              >
                <FaSignOutAlt className="me-1" />
                End Session
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SessionStatus;

