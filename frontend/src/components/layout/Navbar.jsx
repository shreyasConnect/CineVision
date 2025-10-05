import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from '../../store/slices/authSlice';
import { clearSearchResults, setSearchQuery, searchMovies } from '../../store/slices/movieSlice';
import { FaSearch, FaUser, FaSignOutAlt, FaFilm, FaTicketAlt } from 'react-icons/fa';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQueryLocal] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { isSearching } = useSelector((state) => state.movies);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/');
    setIsMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      dispatch(setSearchQuery(searchQuery));
      dispatch(searchMovies(searchQuery));
      navigate('/');
    }
  };

  const handleSearchChange = (e) => {
    setSearchQueryLocal(e.target.value);
  };

  const clearSearch = () => {
    setSearchQueryLocal('');
    dispatch(clearSearchResults());
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <FaFilm className="me-2" />
          CineVision
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/" onClick={() => setIsMenuOpen(false)}>
                Movies
              </Link>
            </li>
            {isAuthenticated && (
              <li className="nav-item">
                <Link className="nav-link" to="/my-bookings" onClick={() => setIsMenuOpen(false)}>
                  <FaTicketAlt className="me-1" />
                  My Bookings
                </Link>
              </li>
            )}
            {isAuthenticated && user?.roles?.includes('ROLE_ADMIN') && (
              <li className="nav-item">
                <Link className="nav-link" to="/admin" onClick={() => setIsMenuOpen(false)}>
                  Admin Panel
                </Link>
              </li>
            )}
          </ul>

          <form className="d-flex me-3" onSubmit={handleSearch}>
            <div className="input-group">
              <input
                className="form-control"
                type="search"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={handleSearchChange}
                style={{ minWidth: '200px' }}
              />
              <button className="btn btn-outline-primary" type="submit" disabled={isSearching}>
                <FaSearch />
              </button>
              {searchQuery && (
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  onClick={clearSearch}
                >
                  ×
                </button>
              )}
            </div>
          </form>

          <ul className="navbar-nav">
            {isAuthenticated ? (
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle d-flex align-items-center"
                  href="#"
                  role="button"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  <FaUser className="me-1" />
                  {user?.username}
                </a>
                <ul className={`dropdown-menu ${isMenuOpen ? 'show' : ''}`}>
                  <li>
                    <Link className="dropdown-item" to="/profile" onClick={() => setIsMenuOpen(false)}>
                      Profile
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/my-bookings" onClick={() => setIsMenuOpen(false)}>
                      My Bookings
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item" onClick={handleLogout}>
                      <FaSignOutAlt className="me-1" />
                      Logout
                    </button>
                  </li>
                </ul>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login" onClick={() => setIsMenuOpen(false)}>
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-primary ms-2" to="/register" onClick={() => setIsMenuOpen(false)}>
                    Sign Up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
