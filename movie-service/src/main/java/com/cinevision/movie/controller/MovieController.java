package com.cinevision.movie.controller;

import com.cinevision.movie.dto.MovieDto;
import com.cinevision.movie.service.MovieService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/movies")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class MovieController {
    
    private final MovieService movieService;
    
    @GetMapping
    public ResponseEntity<List<MovieDto>> getAllActiveMovies() {
        return ResponseEntity.ok(movieService.getAllActiveMovies());
    }
    
    @GetMapping("/upcoming")
    public ResponseEntity<List<MovieDto>> getUpcomingMovies() {
        return ResponseEntity.ok(movieService.getUpcomingMovies());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<MovieDto> getMovieById(@PathVariable Long id) {
        return ResponseEntity.ok(movieService.getMovieById(id));
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<MovieDto>> searchMovies(@RequestParam String title) {
        return ResponseEntity.ok(movieService.searchMovies(title));
    }
    
    @GetMapping("/category/{categoryName}")
    public ResponseEntity<List<MovieDto>> getMoviesByCategory(@PathVariable String categoryName) {
        return ResponseEntity.ok(movieService.getMoviesByCategory(categoryName));
    }
    
    @GetMapping("/actor/{actorName}")
    public ResponseEntity<List<MovieDto>> getMoviesByActor(@PathVariable String actorName) {
        return ResponseEntity.ok(movieService.getMoviesByActor(actorName));
    }
    
    @PostMapping
    public ResponseEntity<MovieDto> createMovie(@RequestBody MovieDto movieDto) {
        return ResponseEntity.ok(movieService.createMovie(movieDto));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<MovieDto> updateMovie(@PathVariable Long id, @RequestBody MovieDto movieDto) {
        return ResponseEntity.ok(movieService.updateMovie(id, movieDto));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMovie(@PathVariable Long id) {
        movieService.deleteMovie(id);
        return ResponseEntity.ok().build();
    }
}

