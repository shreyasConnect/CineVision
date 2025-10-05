@echo off
echo Starting CineVision Microservices...

echo.
echo Starting Docker services...
docker-compose up -d

echo.
echo Waiting for infrastructure services to start...
timeout /t 30 /nobreak

echo.
echo Starting Eureka Server...
start "Eureka Server" cmd /k "cd eureka-server && mvn spring-boot:run"

echo.
echo Waiting for Eureka Server to start...
timeout /t 30 /nobreak

echo.
echo Starting Movie Service...
start "Movie Service" cmd /k "cd movie-service && mvn spring-boot:run"

echo.
echo Starting User Service...
start "User Service" cmd /k "cd user-service && mvn spring-boot:run"

echo.
echo Starting Email Service...
start "Email Service" cmd /k "cd email-service && mvn spring-boot:run"

echo.
echo Waiting for services to register...
timeout /t 30 /nobreak

echo.
echo Starting API Gateway...
start "API Gateway" cmd /k "cd api-gateway && mvn spring-boot:run"

echo.
echo All services are starting...
echo.
echo Service URLs:
echo - Eureka Server: http://localhost:8761 (eureka/password)
echo - API Gateway: http://localhost:8080
echo - Movie Service: http://localhost:8081
echo - User Service: http://localhost:8082
echo - Email Service: http://localhost:8083
echo - Zipkin: http://localhost:9411
echo - Mongo Express: http://localhost:8091
echo.
echo Press any key to exit...
pause > nul

