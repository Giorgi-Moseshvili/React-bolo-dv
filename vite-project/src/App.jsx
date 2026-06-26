import React, { useContext } from 'react';
import { MovieContext } from './context/MovieContext';
import Sidebar from './components/Sidebar';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import './App.css';

function App() {
  const { movies, loading } = useContext(MovieContext);
  const tvSeries = movies.filter(item => item.category === 'TV Series');

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <SearchBar />
        <section className="movies-section">
          <h2>TV Series</h2>
          <div className="movies-grid">
            {tvSeries.map((movie) => (
              <MovieCard key={movie.title} movie={movie} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
