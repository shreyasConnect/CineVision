import React from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaPlay, FaStar, FaCalendarAlt } from 'react-icons/fa';

const SearchResults = ({ results, query }) => {
  return (
    <div className="search-results mb-5">
      <div className="d-flex align-items-center mb-4">
        <FaSearch className="text-primary me-2" />
        <h4 className="text-white mb-0">
          Search Results for "{query}"
        </h4>
        <span className="badge bg-primary ms-3">
          {results.length} {results.length === 1 ? 'movie' : 'movies'} found
        </span>
      </div>

      {results.length > 0 ? (
        <div className="row">
          {results.map((movie) => (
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
          <FaSearch className="text-muted mb-3" size={48} />
          <h4 className="text-muted">No movies found</h4>
          <p className="text-muted">
            We couldn't find any movies matching "{query}". 
            Try a different search term or browse our categories.
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchResults;
