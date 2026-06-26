import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('bookmarked_movies');
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get('https://raw.githubusercontent.com/lomsadze123/movie-api/refs/heads/main/data.json');
        setMovies(response.data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  useEffect(() => {
    localStorage.setItem('bookmarked_movies', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const toggleBookmark = (movieTitle) => {
    if (bookmarks.includes(movieTitle)) {
      setBookmarks(bookmarks.filter(title => title !== movieTitle));
    } else {
      setBookmarks([...bookmarks, movieTitle]);
    }
  };

  return (
    <MovieContext.Provider value={{ movies, bookmarks, toggleBookmark, loading }}>
      {children}
    </MovieContext.Provider>
  );
};