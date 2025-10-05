package com.cinevision.movie.service;

import com.cinevision.movie.dto.*;
import com.cinevision.movie.entity.*;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;

@Component
public class MovieMapper {
    
    public MovieDto toDto(Movie movie) {
        if (movie == null) return null;
        
        MovieDto dto = new MovieDto();
        dto.setId(movie.getId());
        dto.setTitle(movie.getTitle());
        dto.setDescription(movie.getDescription());
        dto.setReleaseDate(movie.getReleaseDate());
        dto.setDurationMinutes(movie.getDurationMinutes());
        dto.setPosterUrl(movie.getPosterUrl());
        dto.setTrailerUrl(movie.getTrailerUrl());
        dto.setImdbRating(movie.getImdbRating());
        dto.setIsActive(movie.getIsActive());
        
        if (movie.getActors() != null) {
            dto.setActors(movie.getActors().stream()
                    .map(this::toActorDto)
                    .collect(Collectors.toList()));
        }
        
        if (movie.getDirectors() != null) {
            dto.setDirectors(movie.getDirectors().stream()
                    .map(this::toDirectorDto)
                    .collect(Collectors.toList()));
        }
        
        if (movie.getCategories() != null) {
            dto.setCategories(movie.getCategories().stream()
                    .map(this::toCategoryDto)
                    .collect(Collectors.toList()));
        }
        
        if (movie.getComments() != null) {
            dto.setComments(movie.getComments().stream()
                    .map(this::toCommentDto)
                    .collect(Collectors.toList()));
        }
        
        return dto;
    }
    
    public Movie toEntity(MovieDto dto) {
        if (dto == null) return null;
        
        Movie movie = new Movie();
        movie.setId(dto.getId());
        movie.setTitle(dto.getTitle());
        movie.setDescription(dto.getDescription());
        movie.setReleaseDate(dto.getReleaseDate());
        movie.setDurationMinutes(dto.getDurationMinutes());
        movie.setPosterUrl(dto.getPosterUrl());
        movie.setTrailerUrl(dto.getTrailerUrl());
        movie.setImdbRating(dto.getImdbRating());
        movie.setIsActive(dto.getIsActive());
        
        return movie;
    }
    
    public void updateEntity(Movie existingMovie, MovieDto dto) {
        if (dto.getTitle() != null) existingMovie.setTitle(dto.getTitle());
        if (dto.getDescription() != null) existingMovie.setDescription(dto.getDescription());
        if (dto.getReleaseDate() != null) existingMovie.setReleaseDate(dto.getReleaseDate());
        if (dto.getDurationMinutes() != null) existingMovie.setDurationMinutes(dto.getDurationMinutes());
        if (dto.getPosterUrl() != null) existingMovie.setPosterUrl(dto.getPosterUrl());
        if (dto.getTrailerUrl() != null) existingMovie.setTrailerUrl(dto.getTrailerUrl());
        if (dto.getImdbRating() != null) existingMovie.setImdbRating(dto.getImdbRating());
        if (dto.getIsActive() != null) existingMovie.setIsActive(dto.getIsActive());
    }
    
    public ActorDto toActorDto(Actor actor) {
        if (actor == null) return null;
        
        ActorDto dto = new ActorDto();
        dto.setId(actor.getId());
        dto.setName(actor.getName());
        dto.setProfileUrl(actor.getProfileUrl());
        return dto;
    }
    
    public DirectorDto toDirectorDto(Director director) {
        if (director == null) return null;
        
        DirectorDto dto = new DirectorDto();
        dto.setId(director.getId());
        dto.setName(director.getName());
        dto.setProfileUrl(director.getProfileUrl());
        return dto;
    }
    
    public CategoryDto toCategoryDto(Category category) {
        if (category == null) return null;
        
        CategoryDto dto = new CategoryDto();
        dto.setId(category.getId());
        dto.setName(category.getName());
        return dto;
    }
    
    public CommentDto toCommentDto(Comment comment) {
        if (comment == null) return null;
        
        CommentDto dto = new CommentDto();
        dto.setId(comment.getId());
        dto.setContent(comment.getContent());
        dto.setUserId(comment.getUserId());
        dto.setUserName(comment.getUserName());
        dto.setCreatedAt(comment.getCreatedAt());
        dto.setMovieId(comment.getMovie() != null ? comment.getMovie().getId() : null);
        return dto;
    }
}

