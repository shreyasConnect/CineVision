package com.cinevision.email.service;

import com.cinevision.email.dto.BookingConfirmationEmail;
import com.cinevision.email.dto.EmailMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {
    
    private final JavaMailSender mailSender;
    
    public void sendEmail(EmailMessage emailMessage) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(emailMessage.getTo());
            message.setSubject(emailMessage.getSubject());
            message.setText(emailMessage.getBody());
            
            mailSender.send(message);
            log.info("Email sent successfully to: {}", emailMessage.getTo());
        } catch (Exception e) {
            log.error("Failed to send email to: {}, Error: {}", emailMessage.getTo(), e.getMessage());
        }
    }
    
    public void sendBookingConfirmation(BookingConfirmationEmail bookingData) {
        String subject = "Booking Confirmation - " + bookingData.getMovieTitle();
        String body = buildBookingConfirmationBody(bookingData);
        
        EmailMessage emailMessage = new EmailMessage(
            bookingData.getUserEmail(),
            subject,
            body,
            "booking-confirmation",
            bookingData
        );
        
        sendEmail(emailMessage);
    }
    
    private String buildBookingConfirmationBody(BookingConfirmationEmail bookingData) {
        return String.format("""
            Dear %s,
            
            Thank you for your booking! Here are your ticket details:
            
            Movie: %s
            Cinema: %s
            City: %s
            Show Date: %s
            Seat Numbers: %s
            Ticket Type: %s
            Total Amount: $%.2f
            Booking Date: %s
            
            Please arrive at the cinema 15 minutes before the show time.
            
            Enjoy your movie!
            
            Best regards,
            CineVision Team
            """,
            bookingData.getUserName(),
            bookingData.getMovieTitle(),
            bookingData.getCinemaName(),
            bookingData.getCity(),
            bookingData.getShowDate(),
            bookingData.getSeatNumbers(),
            bookingData.getTicketType(),
            bookingData.getTotalAmount(),
            bookingData.getBookingDate()
        );
    }
}

