# 🚀 CineVision Setup Guide

## Prerequisites

Before starting, ensure you have the following installed:

- **Java 17** (JDK)
- **Maven 3.6+**
- **Docker & Docker Compose**
- **Git**

## Quick Start

### Option 1: Automated Setup (Recommended)

#### Windows
```bash
start-services.bat
```

#### Linux/Mac
```bash
./start-services.sh
```

### Option 2: Manual Setup

#### Step 1: Clone and Navigate
```bash
git clone <repository-url>
cd CineVision
```

#### Step 2: Start Infrastructure
```bash
docker-compose up -d
```

Wait for all containers to start (about 2-3 minutes).

#### Step 3: Environment Configuration
Create a `.env` file in the root directory:

```env
EMAIL_USERNAME=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
JWT_SECRET_KEY=your-secret-key-here-make-it-very-long-and-secure
```

#### Step 4: Start Services in Order

**Terminal 1 - Eureka Server**
```bash
cd eureka-server
mvn spring-boot:run
```

Wait for "Started EurekaServerApplication" message, then proceed.

**Terminal 2 - Movie Service**
```bash
cd movie-service
mvn spring-boot:run
```

**Terminal 3 - User Service**
```bash
cd user-service
mvn spring-boot:run
```

**Terminal 4 - Email Service**
```bash
cd email-service
mvn spring-boot:run
```

**Terminal 5 - API Gateway**
```bash
cd api-gateway
mvn spring-boot:run
```

## 🔧 Configuration

### Email Setup (Required for Email Service)

1. **Gmail Configuration**:
   - Go to your Google Account settings
   - Enable 2-Factor Authentication
   - Generate an App Password
   - Use the App Password in your `.env` file

2. **Environment Variables**:
   ```env
   EMAIL_USERNAME=your-email@gmail.com
   EMAIL_PASSWORD=your-16-character-app-password
   ```

### Database Configuration

The databases are automatically configured via Docker Compose:

- **PostgreSQL**: `localhost:5432` (cine_vision/postgres/12345)
- **MongoDB**: `localhost:27017` (user/rootuser/rootpass)
- **Redis**: `localhost:6379`

## 🌐 Service URLs

Once all services are running, you can access:

- **Eureka Server**: http://localhost:8761 (eureka/password)
- **API Gateway**: http://localhost:8080
- **Movie Service**: http://localhost:8081
- **User Service**: http://localhost:8082
- **Email Service**: http://localhost:8083
- **Zipkin Tracing**: http://localhost:9411
- **Mongo Express**: http://localhost:8091

## 🧪 Testing the Setup

### 1. Check Eureka Dashboard
Visit http://localhost:8761 and verify all services are registered.

### 2. Test API Gateway
```bash
curl http://localhost:8080/api/movies
```

### 3. Test User Registration
```bash
curl -X POST http://localhost:8080/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }'
```

### 4. Test User Login
```bash
curl -X POST http://localhost:8080/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

## 🐛 Troubleshooting

### Common Issues

#### 1. Port Already in Use
**Error**: `Port 8080 is already in use`

**Solution**:
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8080 | xargs kill -9
```

#### 2. Database Connection Failed
**Error**: `Connection refused`

**Solution**:
```bash
# Check if Docker containers are running
docker ps

# Restart Docker services
docker-compose down
docker-compose up -d
```

#### 3. Eureka Service Registration Failed
**Error**: `Cannot register with Eureka`

**Solution**:
- Ensure Eureka Server is running first
- Wait 30 seconds after starting Eureka
- Check Eureka dashboard at http://localhost:8761

#### 4. Email Service Not Working
**Error**: `Authentication failed`

**Solution**:
- Verify Gmail App Password is correct
- Ensure 2-Factor Authentication is enabled
- Check `.env` file configuration

#### 5. Kafka Connection Issues
**Error**: `Bootstrap server not available`

**Solution**:
```bash
# Check Kafka container
docker logs cinevision-kafka

# Restart Kafka
docker-compose restart kafka
```

### Health Checks

Check service health:

```bash
# Eureka Server
curl http://localhost:8761/actuator/health

# API Gateway
curl http://localhost:8080/actuator/health

# Movie Service
curl http://localhost:8081/actuator/health

# User Service
curl http://localhost:8082/actuator/health

# Email Service
curl http://localhost:8083/actuator/health
```

### Logs

View service logs:

```bash
# Docker services
docker-compose logs -f [service-name]

# Spring Boot services
# Check the terminal where you started each service
```

## 🔄 Restart Services

### Restart All Services
```bash
# Stop all
docker-compose down
# Kill any running Java processes
pkill -f spring-boot

# Start all
docker-compose up -d
# Then restart each service manually
```

### Restart Individual Service
```bash
# Stop the service (Ctrl+C in its terminal)
# Then restart
cd [service-directory]
mvn spring-boot:run
```

## 📊 Monitoring

### Service Discovery
- **Eureka Dashboard**: http://localhost:8761
- **Username**: eureka
- **Password**: password

### Distributed Tracing
- **Zipkin**: http://localhost:9411

### Database Management
- **Mongo Express**: http://localhost:8091
- **Username**: rootuser
- **Password**: rootpass

## 🎯 Next Steps

1. **Frontend Setup**: Set up the React frontend
2. **API Testing**: Use Postman or curl to test endpoints
3. **Database Seeding**: Add sample data
4. **Production Setup**: Configure for production deployment

## 📞 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Verify all prerequisites are installed
3. Check service logs for error messages
4. Ensure all ports are available
5. Verify environment variables are set correctly

## 🎉 Success!

Once all services are running and registered in Eureka, you should see:

- ✅ All 5 services in Eureka dashboard
- ✅ API Gateway routing requests
- ✅ Database connections working
- ✅ Email service ready
- ✅ All health checks passing

Your CineVision backend is now ready! 🎬

