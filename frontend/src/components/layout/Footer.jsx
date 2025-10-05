import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaFilm } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-5 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <div className="d-flex align-items-center mb-3">
              <FaFilm className="text-danger me-2" size={24} />
              <h5 className="mb-0">CineVision</h5>
            </div>
            <p className="text-muted">
              Your premier destination for online cinema ticket booking. 
              Experience the magic of movies with seamless booking and 
              exceptional service.
            </p>
            <div className="d-flex">
              <a href="#" className="text-light me-3">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-light me-3">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-light me-3">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-light">
                <FaYoutube size={20} />
              </a>
            </div>
          </div>
          
          <div className="col-lg-2 col-md-6 mb-4">
            <h6 className="text-danger mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-muted text-decoration-none">
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/" className="text-muted text-decoration-none">
                  Movies
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/" className="text-muted text-decoration-none">
                  Coming Soon
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/" className="text-muted text-decoration-none">
                  About Us
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="col-lg-2 col-md-6 mb-4">
            <h6 className="text-danger mb-3">Support</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-muted text-decoration-none">
                  Help Center
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-muted text-decoration-none">
                  Contact Us
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-muted text-decoration-none">
                  FAQ
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-muted text-decoration-none">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
          
          <div className="col-lg-4 mb-4">
            <h6 className="text-danger mb-3">Newsletter</h6>
            <p className="text-muted mb-3">
              Subscribe to get updates on new movies and special offers.
            </p>
            <div className="input-group">
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                style={{ backgroundColor: '#2d2d2d', border: '1px solid #444', color: '#fff' }}
              />
              <button className="btn btn-danger" type="button">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <hr className="my-4" style={{ borderColor: '#444' }} />
        
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="text-muted mb-0">
              &copy; 2024 CineVision. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <p className="text-muted mb-0">
              Made with ❤️ for movie lovers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
