import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from '../store/slices/authSlice';
import sessionService from '../services/sessionService';

const useSession = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [sessionInfo, setSessionInfo] = useState(null);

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

  const logout = () => {
    dispatch(logoutUser());
  };

  const refreshSession = () => {
    sessionService.refreshSession();
    const info = sessionService.getSessionInfo();
    setSessionInfo(info);
  };

  const updateUserData = (updatedUser) => {
    sessionService.updateUserData(updatedUser);
    const info = sessionService.getSessionInfo();
    setSessionInfo(info);
  };

  const isAdmin = () => {
    return sessionService.isAdmin();
  };

  const getTimeRemaining = () => {
    return sessionInfo ? sessionInfo.timeRemaining : 0;
  };

  const formatTimeRemaining = () => {
    const timeRemaining = getTimeRemaining();
    if (timeRemaining <= 0) return 'Expired';
    
    const hours = Math.floor(timeRemaining / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  return {
    user,
    isAuthenticated,
    sessionInfo,
    logout,
    refreshSession,
    updateUserData,
    isAdmin,
    getTimeRemaining,
    formatTimeRemaining,
  };
};

export default useSession;

