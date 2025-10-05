# 🎬 CineVision - Backend Microservices

A full-stack online cinema ticket booking system built with microservices architecture.

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   API Gateway   │    │  Eureka Server  │
│   (React)       │◄──►│   (Port 8080)   │◄──►│   (Port 8761)   │
│   Port 3000     │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                ┌───────────────┼───────────────┐
                │               │               │
        ┌───────▼──────┐ ┌──────▼──────┐ ┌─────▼─────┐
        │ Movie Service│ │User Service │ │Email Svc  │
        │ (Port 8081)  │ │(Port 8082)  │ │(Port 8083)│
        │ PostgreSQL   │ │  MongoDB    │ │   Kafka   │
        │    Redis     │ │             │ │   SMTP    │
        └──────────────┘ └─────────────┘ └───────────┘
```

## 🚀 Quick Start

### Prerequisites
- Java 17
- Maven 3.6+
- Docker & Docker Compose
- Node.js 16+ (for frontend)

### Windows
```bash
start-services.bat
```

### Linux/Mac
```bash
./start-services.sh
```

### Manual Setup

1. **Start Infrastructure Services**
```bash
docker-compose up -d
```

2. **Set Environment Variables**
Create a `.env` file:
```env
EMAIL_USERNAME=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
JWT_SECRET_KEY=your-secret-key-here
```

3. **Start Services in Order**
```bash
# Terminal 1 - Eureka Server
cd eureka-server && mvn spring-boot:run

# Terminal 2 - Movie Service
cd movie-service && mvn spring-boot:run

# Terminal 3 - User Service
cd user-service && mvn spring-boot:run

# Terminal 4 - Email Service
cd email-service && mvn spring-boot:run

# Terminal 5 - API Gateway
cd api-gateway && mvn spring-boot:run
```

## 📋 Services

### 1. Eureka Server (Port 8761)
- **Purpose**: Service discovery and registration
- **Security**: Basic authentication (eureka/password)
- **URL**: http://localhost:8761

### 2. API Gateway (Port 8080)
- **Purpose**: Single entry point for all client requests
- **Features**: Load balancing, routing, CORS handling
- **URL**: http://localhost:8080

### 3. Movie Service (Port 8081)
- **Purpose**: Movie management and ticket booking
- **Database**: PostgreSQL + Redis (caching)
- **Features**: Movie CRUD, seat selection, payment processing

### 4. User Service (Port 8082)
- **Purpose**: User authentication and authorization
- **Database**: MongoDB
- **Features**: User registration, login, JWT token generation

### 5. Email Service (Port 8083)
- **Purpose**: Email notifications and confirmations
- **Features**: Ticket confirmations, booking notifications
- **Technology**: Kafka + SMTP

## 🗄️ Databases

### PostgreSQL (Movie Service)
- **Host**: localhost:5432
- **Database**: cine_vision
- **Username**: postgres
- **Password**: 12345

### MongoDB (User Service)
- **Host**: localhost:27017
- **Database**: user
- **Username**: rootuser
- **Password**: rootpass
- **Admin UI**: http://localhost:8091

### Redis (Caching)
- **Host**: localhost:6379
- **Purpose**: Caching movies, actors, directors

## 🔧 Configuration

### Email Setup
1. Enable 2-Factor Authentication on Gmail
2. Generate App Password
3. Set environment variables:
```env
EMAIL_USERNAME=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

### JWT Configuration
```yaml
jwt:
  secret: your-secret-key-here
  expiration: 86400
```

## 📊 Monitoring

- **Eureka Dashboard**: http://localhost:8761
- **Zipkin Tracing**: http://localhost:9411
- **Mongo Express**: http://localhost:8091

## 🛠️ Development

### Building All Services
```bash
mvn clean install
```

### Running Tests
```bash
mvn test
```

### Docker Commands
```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f [service-name]

# Rebuild services
docker-compose up --build
```

## 🔐 Security

- **JWT Authentication**: User authentication with JWT tokens
- **Role-Based Access**: Admin vs Customer permissions
- **Password Encryption**: BCrypt encryption
- **CORS Configuration**: Cross-origin resource sharing

## 📝 API Endpoints

### Movie Service
- `GET /api/movies` - Get all active movies
- `GET /api/movies/{id}` - Get movie by ID
- `POST /api/movies` - Create movie (Admin)
- `PUT /api/movies/{id}` - Update movie (Admin)
- `DELETE /api/movies/{id}` - Delete movie (Admin)

### User Service
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `GET /api/users/{id}` - Get user by ID
- `GET /api/users` - Get all users (Admin)

### Email Service
- `POST /api/emails/send` - Send email
- `GET /api/emails/health` - Health check

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Check if ports 8080-8083, 8761 are available
   - Command: `netstat -ano | findstr :PORT`

2. **Database Connection Issues**
   - Ensure Docker containers are running
   - Check: `docker ps`

3. **Service Discovery Issues**
   - Start Eureka Server first, wait 30 seconds
   - Check Eureka Dashboard

4. **Email Service Issues**
   - Verify email credentials and Gmail App Password
   - Check Kafka is running

## 📁 Project Structure

```
CineVision/
├── eureka-server/              # Service Discovery
├── api-gateway/                # API Gateway Service
├── movie-service/              # Movie Management Service
├── user-service/               # User Authentication Service
├── email-service/              # Email Notification Service
├── docker-compose.yml          # Infrastructure Services
├── start-services.bat          # Windows startup script
├── start-services.sh           # Linux/Mac startup script
└── README.md                   # This documentation
```

## 🎯 Features

- ✅ Movie browsing and management
- ✅ User authentication and authorization
- ✅ Ticket booking system
- ✅ Email notifications
- ✅ Admin panel functionality
- ✅ Microservices architecture
- ✅ Service discovery
- ✅ Load balancing
- ✅ Caching with Redis
- ✅ Message queuing with Kafka
- ✅ Distributed tracing
- ✅ Health monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

