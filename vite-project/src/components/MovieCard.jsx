import React, { useContext } from 'react';
import { MovieContext } from '../context/MovieContext';

const MovieCard = ({ movie }) => {
  const { bookmarks, toggleBookmark } = useContext(MovieContext);
  const isBookmarked = bookmarks.includes(movie.title);

  return (
    <div className="movie-card">
      <div className="thumbnail-container">
        <img src={movie.thumbnail.regular.large} alt={movie.title} className="movie-img" />
        <button className={`bookmark-btn ${isBookmarked ? 'active' : ''}`} onClick={() => toggleBookmark(movie.title)}>
          <svg width="12" height="14" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.61 0c.768 0 1.39.622 1.39 1.39v11.598a.556.556 0 0 1-.859.466l-4.73-2.955-4.73 2.955a.556.556 0 0 1-.859-.466V1.39C.832.622 1.454 0 2.222 0h8.388Zm0 1.112H2.222a.278.278 0 0 0-.278.278v10.551l4.162-2.599a.556.556 0 0 1 .588 0l4.162 2.599V1.39a.278.278 0 0 0-.278-.278Z" fill={isBookmarked ? "#10141e" : "none"} stroke="#FFF" strokeWidth="1.5"/>
          </svg>
        </button>
      </div>

      <div className="movie-info">
        <div className="meta-data">
          <span>{movie.year}</span> • 
          <span>{movie.category}</span> • 
          <span>{movie.rating}</span>
        </div>
        <h3 className="movie-title">{movie.title}</h3>
      </div>
    </div>
  );
};

export default MovieCard;