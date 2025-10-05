package com.cinevision.email.consumer;

import com.cinevision.email.dto.BookingConfirmationEmail;
import com.cinevision.email.dto.EmailMessage;
import com.cinevision.email.service.EmailService;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class EmailConsumer {
    
    private final EmailService emailService;
    private final ObjectMapper objectMapper;
    
    @KafkaListener(topics = "booking-confirmation", groupId = "email-service-group")
    public void handleBookingConfirmation(String message) {
        try {
            log.info("Received booking confirmation message: {}", message);
            BookingConfirmationEmail bookingData = objectMapper.readValue(message, BookingConfirmationEmail.class);
            emailService.sendBookingConfirmation(bookingData);
        } catch (Exception e) {
            log.error("Error processing booking confirmation message: {}", e.getMessage());
        }
    }
    
    @KafkaListener(topics = "email-notification", groupId = "email-service-group")
    public void handleEmailNotification(String message) {
        try {
            log.info("Received email notification message: {}", message);
            EmailMessage emailMessage = objectMapper.readValue(message, EmailMessage.class);
            emailService.sendEmail(emailMessage);
        } catch (Exception e) {
            log.error("Error processing email notification message: {}", e.getMessage());
        }
    }
}

