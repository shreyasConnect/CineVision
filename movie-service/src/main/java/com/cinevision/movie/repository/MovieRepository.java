package com.cinevision.movie.repository;

import com.cinevision.movie.entity.Movie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface MovieRepository extends JpaRepository<Movie, Long> {
    
    List<Movie> findByIsActiveTrueOrderByReleaseDateDesc();
    
    List<Movie> findByReleaseDateAfterAndIsActiveTrueOrderByReleaseDateAsc(LocalDate date);
    
    @Query("SELECT m FROM Movie m WHERE m.title LIKE %:title% AND m.isActive = true")
    List<Movie> findByTitleContainingIgnoreCase(@Param("title") String title);
    
    @Query("SELECT m FROM Movie m JOIN m.categories c WHERE c.name = :categoryName AND m.isActive = true")
    List<Movie> findByCategoryName(@Param("categoryName") String categoryName);
    
    @Query("SELECT m FROM Movie m JOIN m.actors a WHERE a.name LIKE %:actorName% AND m.isActive = true")
    List<Movie> findByActorNameContaining(@Param("actorName") String actorName);
}

