package com.cinevision.movie.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MovieDto {
    private Long id;
    private String title;
    private String description;
    private LocalDate releaseDate;
    private Integer durationMinutes;
    private String posterUrl;
    private String trailerUrl;
    private Double imdbRating;
    private Boolean isActive;
    private List<ActorDto> actors;
    private List<DirectorDto> directors;
    private List<CategoryDto> categories;
    private List<CommentDto> comments;
}
