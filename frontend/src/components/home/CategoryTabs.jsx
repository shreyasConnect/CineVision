import React from 'react';
import { FaFilm, FaCalendarAlt, FaTags } from 'react-icons/fa';

const CategoryTabs = ({ activeTab, setActiveTab, onCategoryClick }) => {
  const categories = [
    'Action',
    'Comedy',
    'Drama',
    'Horror',
    'Romance',
    'Sci-Fi',
    'Thriller',
    'Adventure',
    'Animation',
    'Crime',
    'Fantasy',
    'Mystery'
  ];

  const handleCategoryClick = (category) => {
    onCategoryClick(category);
  };

  return (
    <div className="category-tabs mb-5">
      <div className="d-flex flex-wrap justify-content-center mb-4">
        <button
          className={`btn me-3 mb-2 ${activeTab === 'now-playing' ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => setActiveTab('now-playing')}
        >
          <FaFilm className="me-2" />
          Now Playing
        </button>
        <button
          className={`btn me-3 mb-2 ${activeTab === 'coming-soon' ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => setActiveTab('coming-soon')}
        >
          <FaCalendarAlt className="me-2" />
          Coming Soon
        </button>
      </div>

      <div className="category-filters">
        <h6 className="text-white mb-3 text-center">
          <FaTags className="me-2" />
          Browse by Genre
        </h6>
        <div className="d-flex flex-wrap justify-content-center">
          {categories.map((category) => (
            <button
              key={category}
              className={`btn btn-sm me-2 mb-2 ${
                activeTab === 'category' && category === activeTab ? 'btn-primary' : 'btn-outline-secondary'
              }`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryTabs;
