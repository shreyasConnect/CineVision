import React, { useState, useEffect } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { FaExclamationTriangle, FaClock } from 'react-icons/fa';
import sessionService from '../../services/sessionService';

const SessionTimeoutWarning = () => {
  const [show, setShow] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [warningShown, setWarningShown] = useState(false);

  useEffect(() => {
    const checkSessionTimeout = () => {
      const sessionInfo = sessionService.getSessionInfo();
      if (sessionInfo) {
        const timeLeft = sessionInfo.timeRemaining;
        const warningTime = 5 * 60 * 1000; // 5 minutes before timeout
        
        if (timeLeft <= warningTime && timeLeft > 0 && !warningShown) {
          setTimeRemaining(timeLeft);
          setShow(true);
          setWarningShown(true);
        }
      }
    };

    // Check every 30 seconds
    const interval = setInterval(checkSessionTimeout, 30000);
    
    return () => clearInterval(interval);
  }, [warningShown]);

  const handleExtendSession = () => {
    sessionService.refreshSession();
    setShow(false);
    setWarningShown(false);
  };

  const handleLogout = () => {
    sessionService.clearSession();
    setShow(false);
    window.location.href = '/login';
  };

  const formatTime = (milliseconds) => {
    const minutes = Math.floor(milliseconds / (1000 * 60));
    const seconds = Math.floor((milliseconds % (1000 * 60)) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <Modal show={show} onHide={() => setShow(false)} centered backdrop="static">
      <Modal.Header closeButton className="bg-warning text-dark">
        <Modal.Title>
          <FaExclamationTriangle className="me-2" />
          Session Timeout Warning
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="text-center">
        <div className="mb-3">
          <FaClock className="text-warning" size={48} />
        </div>
        <h5>Your session will expire soon!</h5>
        <p className="text-muted">
          You have <strong>{formatTime(timeRemaining)}</strong> remaining before your session expires.
        </p>
        <p className="small text-muted">
          Click "Extend Session" to continue, or "Logout" to end your session now.
        </p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-secondary" onClick={handleLogout}>
          Logout
        </Button>
        <Button variant="warning" onClick={handleExtendSession}>
          Extend Session
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default SessionTimeoutWarning;

