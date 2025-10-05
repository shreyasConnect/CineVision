import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchMovies, fetchUpcomingMovies, setSelectedCategory, fetchMoviesByCategory } from '../store/slices/movieSlice';
import HeroSection from '../components/home/HeroSection';
import MovieCarousel from '../components/home/MovieCarousel';
import CategoryTabs from '../components/home/CategoryTabs';
import SearchResults from '../components/home/SearchResults';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { FaPlay, FaStar, FaCalendarAlt } from 'react-icons/fa';

const HomePage = () => {
  const dispatch = useDispatch();
  const { 
    movies, 
    upcomingMovies, 
    searchResults, 
    searchQuery, 
    categoryMovies, 
    selectedCategory,
    isLoading 
  } = useSelector((state) => state.movies);

  const [activeTab, setActiveTab] = useState('now-playing');

  useEffect(() => {
    if (activeTab === 'now-playing') {
      dispatch(fetchMovies());
    } else if (activeTab === 'coming-soon') {
      dispatch(fetchUpcomingMovies());
    }
  }, [dispatch, activeTab]);

  const handleCategoryClick = (category) => {
    setActiveTab('category');
    dispatch(setSelectedCategory(category));
    dispatch(fetchMoviesByCategory(category));
  };

  const getDisplayMovies = () => {
    if (searchQuery && searchResults.length > 0) {
      return searchResults;
    }
    if (activeTab === 'now-playing') {
      return movies;
    }
    if (activeTab === 'coming-soon') {
      return upcomingMovies;
    }
    if (activeTab === 'category') {
      return categoryMovies;
    }
    return movies;
  };

  const displayMovies = getDisplayMovies();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="home-page">
      {/* Hero Section */}
      <HeroSection movies={movies.slice(0, 5)} />

      {/* Main Content */}
      <div className="container py-5">
        {/* Search Results */}
        {searchQuery && searchResults.length > 0 && (
          <SearchResults results={searchResults} query={searchQuery} />
        )}

        {/* Category Tabs */}
        {!searchQuery && (
          <CategoryTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onCategoryClick={handleCategoryClick}
          />
        )}

        {/* Movies Grid */}
        {!searchQuery && (
          <div className="movies-section">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="text-white">
                {activeTab === 'now-playing' && 'Now Playing'}
                {activeTab === 'coming-soon' && 'Coming Soon'}
                {activeTab === 'category' && selectedCategory}
              </h2>
              <Link to="/" className="btn btn-outline-primary">
                View All
              </Link>
            </div>

            {displayMovies.length > 0 ? (
              <div className="row">
                {displayMovies.map((movie) => (
                  <div key={movie.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                    <div className="movie-card h-100">
                      <div className="position-relative">
                        <img
                          src={movie.posterUrl || '/api/placeholder/300/400'}
                          alt={movie.title}
                          className="card-img-top"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/300x400/2d2d2d/ffffff?text=No+Image';
                          }}
                        />
                        <div className="movie-overlay">
                          <div className="movie-actions">
                            <Link
                              to={`/movie/${movie.id}`}
                              className="btn btn-primary btn-sm me-2"
                            >
                              <FaPlay className="me-1" />
                              Details
                            </Link>
                            <Link
                              to={`/movie/${movie.id}/book`}
                              className="btn btn-outline-light btn-sm"
                            >
                              Book Now
                            </Link>
                          </div>
                        </div>
                        {movie.imdbRating && (
                          <div className="rating-badge">
                            <FaStar className="text-warning me-1" />
                            {movie.imdbRating}
                          </div>
                        )}
                      </div>
                      <div className="card-body">
                        <h5 className="card-title text-white mb-2">{movie.title}</h5>
                        <p className="card-text text-muted small mb-2">
                          {movie.description?.substring(0, 100)}...
                        </p>
                        <div className="d-flex justify-content-between align-items-center">
                          <small className="text-muted">
                            <FaCalendarAlt className="me-1" />
                            {new Date(movie.releaseDate).getFullYear()}
                          </small>
                          <small className="text-muted">
                            {movie.durationMinutes} min
                          </small>
                        </div>
                        {movie.categories && movie.categories.length > 0 && (
                          <div className="mt-2">
                            {movie.categories.slice(0, 2).map((category, index) => (
                              <span
                                key={index}
                                className="badge bg-secondary me-1"
                              >
                                {category.name}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-5">
                <h4 className="text-muted">No movies found</h4>
                <p className="text-muted">Try adjusting your search or browse our categories.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
