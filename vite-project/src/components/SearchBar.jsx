import React from 'react';

const SearchBar = () => {
  return (
    <div className="search-bar-container">
      <svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" className="search-icon">
        <path d="M19 11A8 8 0 1 1 11 3a8 8 0 0 1 8 11Zm-2.3-1.7A1 1 0 0 0 15 11v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1a1 1 0 0 0-1.3-1.7ZM22 20.6l-4.85-4.85" stroke="#FFF" strokeWidth="3" fill="none" fillRule="evenodd" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <input type="text" placeholder="Search for TV series" className="search-input" />
    </div>
  );
};

export default SearchBar;
