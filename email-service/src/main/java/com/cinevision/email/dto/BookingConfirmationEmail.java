package com.cinevision.email.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingConfirmationEmail {
    private String userEmail;
    private String userName;
    private String movieTitle;
    private String cinemaName;
    private String city;
    private LocalDateTime showDate;
    private String seatNumbers;
    private String ticketType;
    private Double totalAmount;
    private LocalDateTime bookingDate;
}

