# 🎬 CineVision Frontend

A modern, responsive React frontend for the CineVision cinema ticket booking system.

## ✨ Features

- **Modern UI/UX**: Beautiful, intuitive interface with dark theme
- **Session Management**: Advanced session handling with timeout warnings
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **State Management**: Redux Toolkit for efficient state management
- **Authentication**: JWT-based authentication with role-based access
- **Real-time Updates**: Live session monitoring and timeout warnings
- **Movie Browsing**: Browse movies with search and filtering
- **Ticket Booking**: Complete booking flow with seat selection
- **Admin Panel**: Content management for administrators

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Backend services running (see main README)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## 🔧 Session Management

The frontend includes advanced session management features:

### Features
- **Automatic Session Refresh**: Sessions refresh on user activity
- **Timeout Warnings**: 5-minute warning before session expires
- **Session Monitoring**: Real-time session status display
- **Secure Storage**: Encrypted session data in localStorage
- **Auto Logout**: Automatic logout on session expiry

### Session Service
```javascript
import sessionService from './services/sessionService';

// Create session
sessionService.createSession(user, token);

// Get current user
const user = sessionService.getCurrentUser();

// Check authentication
const isAuth = sessionService.isAuthenticated();

// Refresh session
sessionService.refreshSession();

// Clear session
sessionService.clearSession();
```

### Session Hook
```javascript
import useSession from './hooks/useSession';

const MyComponent = () => {
  const { user, isAuthenticated, logout, refreshSession } = useSession();
  
  // Use session data
};
```

## 📱 Components

### Layout Components
- `Navbar.jsx` - Navigation bar with search and user menu
- `Footer.jsx` - Footer with links and newsletter signup
- `SessionStatus.jsx` - Session information display
- `SessionTimeoutWarning.jsx` - Timeout warning modal

### Page Components
- `HomePage.jsx` - Movie carousel and browsing
- `MovieDetailPage.jsx` - Movie details and reviews
- `BookingPage.jsx` - Ticket booking flow
- `LoginPage.jsx` - User authentication
- `RegisterPage.jsx` - User registration
- `ProfilePage.jsx` - User profile management
- `AdminPage.jsx` - Admin content management

### Common Components
- `LoadingSpinner.jsx` - Loading indicator
- `ProtectedRoute.jsx` - Route protection
- `MovieCard.jsx` - Movie display card
- `SeatMap.jsx` - Interactive seat selection

## 🎨 Styling

The app uses a custom dark theme with:
- **Primary Color**: CineVision Red (#e50914)
- **Background**: Dark (#0a0a0a, #1a1a1a)
- **Text**: White with muted variants
- **Bootstrap 5**: For responsive grid and components
- **Custom CSS**: For animations and effects

### Key Styles
- Smooth transitions and hover effects
- Responsive design for all screen sizes
- Custom scrollbars and form styling
- Loading animations and skeleton screens

## 🔐 Authentication

### Login Flow
1. User enters credentials
2. API call to backend
3. JWT token received
4. Session created with 24-hour timeout
5. User redirected to homepage

### Session Management
- **Timeout**: 24 hours of inactivity
- **Warning**: 5 minutes before expiry
- **Refresh**: On any user activity
- **Storage**: Encrypted localStorage

### Protected Routes
```javascript
<ProtectedRoute adminOnly>
  <AdminPage />
</ProtectedRoute>
```

## 📊 State Management

### Redux Slices
- `authSlice.jsx` - Authentication state
- `movieSlice.jsx` - Movie data and search
- `bookingSlice.jsx` - Booking flow state

### API Integration
- Centralized API service with interceptors
- Automatic token attachment
- Error handling and session management
- Request/response logging

## 🎯 Key Features

### Movie Browsing
- Hero carousel with featured movies
- Category-based filtering
- Search functionality
- Movie details with reviews

### Ticket Booking
- City and cinema selection
- Showtime selection
- Interactive seat map
- Payment processing
- Email confirmations

### User Management
- Profile management
- Booking history
- Session monitoring
- Role-based access

## 🛠️ Development

### File Structure
```
src/
├── components/          # Reusable components
│   ├── auth/           # Authentication components
│   ├── common/         # Common UI components
│   ├── home/           # Homepage components
│   └── layout/         # Layout components
├── hooks/              # Custom React hooks
├── pages/              # Page components
├── services/           # API and utility services
├── store/              # Redux store and slices
└── styles/             # CSS and styling
```

### Environment Variables
```env
REACT_APP_API_URL=http://localhost:8080
REACT_APP_ENV=development
```

### Scripts
```bash
npm start          # Development server
npm run build      # Production build
npm test           # Run tests
npm run dev        # Development with hot reload
npm run prod       # Production build and serve
```

## 🔧 Configuration

### API Configuration
The app automatically connects to the backend API Gateway at `http://localhost:8080`.

### Session Configuration
- **Timeout**: 24 hours (configurable)
- **Warning**: 5 minutes before expiry
- **Refresh**: On user activity
- **Storage**: localStorage with encryption

### Responsive Breakpoints
- **Mobile**: < 576px
- **Tablet**: 576px - 768px
- **Desktop**: > 768px

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Environment Setup
```env
REACT_APP_API_URL=https://your-api-domain.com
REACT_APP_ENV=production
```

### Docker Deployment
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🐛 Troubleshooting

### Common Issues

1. **Session Expired**
   - Check if backend is running
   - Verify JWT token validity
   - Clear localStorage and re-login

2. **API Connection Failed**
   - Ensure backend services are running
   - Check API Gateway configuration
   - Verify CORS settings

3. **Build Errors**
   - Clear node_modules and reinstall
   - Check for TypeScript errors
   - Verify all dependencies

### Debug Mode
Enable debug logging by setting:
```javascript
localStorage.setItem('debug', 'true');
```

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**CineVision Frontend** - Built with ❤️ for movie lovers

