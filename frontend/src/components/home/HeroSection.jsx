import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlay, FaStar, FaCalendarAlt, FaClock } from 'react-icons/fa';

const HeroSection = ({ movies }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (movies.length > 0) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % movies.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [movies.length]);

  if (!movies || movies.length === 0) {
    return (
      <div className="hero-section">
        <div className="container">
          <div className="hero-content text-center">
            <h1 className="display-4 fw-bold text-white mb-4">
              Welcome to CineVision
            </h1>
            <p className="lead text-white mb-4">
              Your premier destination for online cinema ticket booking
            </p>
            <Link to="/" className="btn btn-primary btn-lg">
              Explore Movies
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentMovie = movies[currentSlide];

  return (
    <div className="hero-section">
      <div className="hero-slide">
        <div
          className="hero-background"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${currentMovie.posterUrl || '/api/placeholder/1920/1080'})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
        <div className="container">
          <div className="hero-content">
            <div className="row align-items-center min-vh-100">
              <div className="col-lg-6">
                <div className="hero-text">
                  <h1 className="display-3 fw-bold text-white mb-4 fade-in">
                    {currentMovie.title}
                  </h1>
                  <div className="movie-meta mb-4">
                    <div className="d-flex align-items-center mb-3">
                      {currentMovie.imdbRating && (
                        <div className="rating me-4">
                          <FaStar className="text-warning me-1" />
                          <span className="text-white fw-bold">
                            {currentMovie.imdbRating}/10
                          </span>
                        </div>
                      )}
                      <div className="d-flex align-items-center me-4">
                        <FaCalendarAlt className="text-white me-2" />
                        <span className="text-white">
                          {new Date(currentMovie.releaseDate).getFullYear()}
                        </span>
                      </div>
                      <div className="d-flex align-items-center">
                        <FaClock className="text-white me-2" />
                        <span className="text-white">
                          {currentMovie.durationMinutes} min
                        </span>
                      </div>
                    </div>
                    {currentMovie.categories && currentMovie.categories.length > 0 && (
                      <div className="genres mb-3">
                        {currentMovie.categories.map((category, index) => (
                          <span
                            key={index}
                            className="badge bg-danger me-2 mb-2"
                          >
                            {category.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <p className="lead text-white mb-4 slide-in-left">
                    {currentMovie.description?.substring(0, 200)}...
                  </p>
                  <div className="hero-actions slide-in-right">
                    <Link
                      to={`/movie/${currentMovie.id}`}
                      className="btn btn-primary btn-lg me-3"
                    >
                      <FaPlay className="me-2" />
                      Learn More
                    </Link>
                    <Link
                      to={`/movie/${currentMovie.id}/book`}
                      className="btn btn-outline-light btn-lg"
                    >
                      Book Tickets
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="hero-poster text-center">
                  <img
                    src={currentMovie.posterUrl || '/api/placeholder/400/600'}
                    alt={currentMovie.title}
                    className="img-fluid rounded shadow-lg"
                    style={{ maxHeight: '600px' }}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x600/2d2d2d/ffffff?text=No+Image';
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      {movies.length > 1 && (
        <div className="slide-indicators">
          <div className="container">
            <div className="d-flex justify-content-center">
              {movies.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .hero-section {
          position: relative;
          height: 100vh;
          overflow: hidden;
        }

        .hero-slide {
          position: relative;
          height: 100%;
          display: flex;
          align-items: center;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
        }

        .hero-text {
          animation: fadeInUp 1s ease-out;
        }

        .hero-poster {
          animation: fadeInRight 1s ease-out;
        }

        .slide-indicators {
          position: absolute;
          bottom: 2rem;
          left: 0;
          right: 0;
          z-index: 3;
        }

        .indicator {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.5);
          background: transparent;
          margin: 0 5px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .indicator.active {
          background: #e50914;
          border-color: #e50914;
        }

        .indicator:hover {
          border-color: #e50914;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @media (max-width: 768px) {
          .hero-section {
            height: 70vh;
          }
          
          .hero-text h1 {
            font-size: 2.5rem;
          }
          
          .hero-poster {
            margin-top: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default HeroSection;
