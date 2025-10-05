// Session Management Service
class SessionService {
  constructor() {
    this.SESSION_KEY = 'cinevision_session';
    this.TOKEN_KEY = 'cinevision_token';
    this.USER_KEY = 'cinevision_user';
    this.SESSION_TIMEOUT = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
  }

  // Create a new session
  createSession(user, token) {
    const sessionData = {
      user,
      token,
      createdAt: Date.now(),
      lastActivity: Date.now(),
      isActive: true
    };

    localStorage.setItem(this.SESSION_KEY, JSON.stringify(sessionData));
    localStorage.setItem(this.TOKEN_KEY, token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));

    // Set up session timeout
    this.setSessionTimeout();
  }

  // Get current session
  getSession() {
    try {
      const sessionData = localStorage.getItem(this.SESSION_KEY);
      if (!sessionData) return null;

      const session = JSON.parse(sessionData);
      
      // Check if session is expired
      if (this.isSessionExpired(session)) {
        this.clearSession();
        return null;
      }

      // Update last activity
      this.updateLastActivity();
      return session;
    } catch (error) {
      console.error('Error getting session:', error);
      this.clearSession();
      return null;
    }
  }

  // Check if session is expired
  isSessionExpired(session) {
    if (!session) return true;
    
    const now = Date.now();
    const timeSinceLastActivity = now - session.lastActivity;
    
    return timeSinceLastActivity > this.SESSION_TIMEOUT;
  }

  // Update last activity timestamp
  updateLastActivity() {
    try {
      const sessionData = localStorage.getItem(this.SESSION_KEY);
      if (sessionData) {
        const session = JSON.parse(sessionData);
        session.lastActivity = Date.now();
        localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
      }
    } catch (error) {
      console.error('Error updating last activity:', error);
    }
  }

  // Set session timeout
  setSessionTimeout() {
    // Clear any existing timeout
    if (this.sessionTimeoutId) {
      clearTimeout(this.sessionTimeoutId);
    }

    // Set new timeout
    this.sessionTimeoutId = setTimeout(() => {
      this.clearSession();
      // Redirect to login page
      window.location.href = '/login';
    }, this.SESSION_TIMEOUT);
  }

  // Clear session timeout
  clearSessionTimeout() {
    if (this.sessionTimeoutId) {
      clearTimeout(this.sessionTimeoutId);
      this.sessionTimeoutId = null;
    }
  }

  // Clear session
  clearSession() {
    localStorage.removeItem(this.SESSION_KEY);
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.clearSessionTimeout();
  }

  // Get current user
  getCurrentUser() {
    const session = this.getSession();
    return session ? session.user : null;
  }

  // Get current token
  getCurrentToken() {
    const session = this.getSession();
    return session ? session.token : null;
  }

  // Check if user is authenticated
  isAuthenticated() {
    const session = this.getSession();
    return session && session.isActive;
  }

  // Check if user is admin
  isAdmin() {
    const user = this.getCurrentUser();
    return user && user.roles && user.roles.includes('ROLE_ADMIN');
  }

  // Refresh session (extend timeout)
  refreshSession() {
    const session = this.getSession();
    if (session) {
      this.updateLastActivity();
      this.setSessionTimeout();
    }
  }

  // Update user data in session
  updateUserData(updatedUser) {
    try {
      const session = this.getSession();
      if (session) {
        session.user = { ...session.user, ...updatedUser };
        localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
        localStorage.setItem(this.USER_KEY, JSON.stringify(session.user));
      }
    } catch (error) {
      console.error('Error updating user data:', error);
    }
  }

  // Get session info
  getSessionInfo() {
    const session = this.getSession();
    if (!session) return null;

    return {
      user: session.user,
      createdAt: new Date(session.createdAt).toLocaleString(),
      lastActivity: new Date(session.lastActivity).toLocaleString(),
      timeRemaining: this.SESSION_TIMEOUT - (Date.now() - session.lastActivity),
      isActive: session.isActive
    };
  }

  // Initialize session monitoring
  initializeSessionMonitoring() {
    // Update last activity on user interaction
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    const updateActivity = () => {
      this.updateLastActivity();
    };

    events.forEach(event => {
      document.addEventListener(event, updateActivity, true);
    });

    // Check session validity every 5 minutes
    setInterval(() => {
      const session = this.getSession();
      if (!session) {
        // Session expired, redirect to login
        window.location.href = '/login';
      }
    }, 5 * 60 * 1000);
  }
}

// Create singleton instance
const sessionService = new SessionService();

export default sessionService;

