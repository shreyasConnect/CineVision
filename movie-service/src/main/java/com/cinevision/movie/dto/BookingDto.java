package com.cinevision.movie.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingDto {
    private Long id;
    private Long userId;
    private String userEmail;
    private String userName;
    private Double totalAmount;
    private LocalDateTime bookingDate;
    private LocalDateTime showDate;
    private String cinemaName;
    private String city;
    private String seatNumbers;
    private String ticketType;
    private Boolean isConfirmed;
    private Long movieId;
    private String movieTitle;
}

