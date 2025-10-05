package com.cinevision.movie.service;

import com.cinevision.movie.dto.MovieDto;
import com.cinevision.movie.entity.Movie;
import com.cinevision.movie.repository.MovieRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MovieService {
    
    private final MovieRepository movieRepository;
    private final MovieMapper movieMapper;
    
    @Cacheable(value = "movies", key = "'all-active'")
    public List<MovieDto> getAllActiveMovies() {
        return movieRepository.findByIsActiveTrueOrderByReleaseDateDesc()
                .stream()
                .map(movieMapper::toDto)
                .collect(Collectors.toList());
    }
    
    @Cacheable(value = "movies", key = "'upcoming'")
    public List<MovieDto> getUpcomingMovies() {
        return movieRepository.findByReleaseDateAfterAndIsActiveTrueOrderByReleaseDateAsc(LocalDate.now())
                .stream()
                .map(movieMapper::toDto)
                .collect(Collectors.toList());
    }
    
    @Cacheable(value = "movies", key = "#id")
    public MovieDto getMovieById(Long id) {
        return movieRepository.findById(id)
                .map(movieMapper::toDto)
                .orElseThrow(() -> new RuntimeException("Movie not found with id: " + id));
    }
    
    public List<MovieDto> searchMovies(String title) {
        return movieRepository.findByTitleContainingIgnoreCase(title)
                .stream()
                .map(movieMapper::toDto)
                .collect(Collectors.toList());
    }
    
    public List<MovieDto> getMoviesByCategory(String categoryName) {
        return movieRepository.findByCategoryName(categoryName)
                .stream()
                .map(movieMapper::toDto)
                .collect(Collectors.toList());
    }
    
    public List<MovieDto> getMoviesByActor(String actorName) {
        return movieRepository.findByActorNameContaining(actorName)
                .stream()
                .map(movieMapper::toDto)
                .collect(Collectors.toList());
    }
    
    public MovieDto createMovie(MovieDto movieDto) {
        Movie movie = movieMapper.toEntity(movieDto);
        Movie savedMovie = movieRepository.save(movie);
        return movieMapper.toDto(savedMovie);
    }
    
    public MovieDto updateMovie(Long id, MovieDto movieDto) {
        Movie existingMovie = movieRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Movie not found with id: " + id));
        
        movieMapper.updateEntity(existingMovie, movieDto);
        Movie updatedMovie = movieRepository.save(existingMovie);
        return movieMapper.toDto(updatedMovie);
    }
    
    public void deleteMovie(Long id) {
        movieRepository.deleteById(id);
    }
}

