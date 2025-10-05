#!/bin/bash

echo "Starting CineVision Microservices..."

echo ""
echo "Starting Docker services..."
docker-compose up -d

echo ""
echo "Waiting for infrastructure services to start..."
sleep 30

echo ""
echo "Starting Eureka Server..."
cd eureka-server
mvn spring-boot:run &
EUREKA_PID=$!

echo ""
echo "Waiting for Eureka Server to start..."
sleep 30

echo ""
echo "Starting Movie Service..."
cd ../movie-service
mvn spring-boot:run &
MOVIE_PID=$!

echo ""
echo "Starting User Service..."
cd ../user-service
mvn spring-boot:run &
USER_PID=$!

echo ""
echo "Starting Email Service..."
cd ../email-service
mvn spring-boot:run &
EMAIL_PID=$!

echo ""
echo "Waiting for services to register..."
sleep 30

echo ""
echo "Starting API Gateway..."
cd ../api-gateway
mvn spring-boot:run &
GATEWAY_PID=$!

echo ""
echo "All services are starting..."
echo ""
echo "Service URLs:"
echo "- Eureka Server: http://localhost:8761 (eureka/password)"
echo "- API Gateway: http://localhost:8080"
echo "- Movie Service: http://localhost:8081"
echo "- User Service: http://localhost:8082"
echo "- Email Service: http://localhost:8083"
echo "- Zipkin: http://localhost:9411"
echo "- Mongo Express: http://localhost:8091"
echo ""
echo "Press Ctrl+C to stop all services"

# Function to cleanup processes on exit
cleanup() {
    echo ""
    echo "Stopping services..."
    kill $EUREKA_PID $MOVIE_PID $USER_PID $EMAIL_PID $GATEWAY_PID 2>/dev/null
    docker-compose down
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for user to stop
wait

