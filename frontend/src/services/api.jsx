import axios from 'axios';
import sessionService from './sessionService';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = sessionService.getCurrentToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    // Refresh session on successful requests
    sessionService.refreshSession();
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      sessionService.clearSession();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/api/users/login', credentials),
  register: (userData) => api.post('/api/users/register', userData),
  getUserById: (id) => api.get(`/api/users/${id}`),
  updateUser: (id, userData) => api.put(`/api/users/${id}`, userData),
};

// Movie API
export const movieAPI = {
  getMovies: () => api.get('/api/movies'),
  getUpcomingMovies: () => api.get('/api/movies/upcoming'),
  getMovieById: (id) => api.get(`/api/movies/${id}`),
  searchMovies: (query) => api.get(`/api/movies/search?title=${query}`),
  getMoviesByCategory: (category) => api.get(`/api/movies/category/${category}`),
  getMoviesByActor: (actor) => api.get(`/api/movies/actor/${actor}`),
  createMovie: (movieData) => api.post('/api/movies', movieData),
  updateMovie: (id, movieData) => api.put(`/api/movies/${id}`, movieData),
  deleteMovie: (id) => api.delete(`/api/movies/${id}`),
  addComment: (movieId, comment) => api.post(`/api/movies/${movieId}/comments`, comment),
};

// Booking API
export const bookingAPI = {
  createBooking: (bookingData) => api.post('/api/bookings', bookingData),
  getUserBookings: (userId) => api.get(`/api/bookings/user/${userId}`),
  getBookingById: (id) => api.get(`/api/bookings/${id}`),
  cancelBooking: (id) => api.delete(`/api/bookings/${id}`),
};

// Email API
export const emailAPI = {
  sendEmail: (emailData) => api.post('/api/emails/send', emailData),
  sendBookingConfirmation: (bookingData) => api.post('/api/emails/booking-confirmation', bookingData),
};

export default api;
