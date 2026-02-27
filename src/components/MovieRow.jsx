import { useRef, useState } from 'react';
import MovieCard from './MovieCard';
import './MovieRow.css';

function MovieRow({ title, movies, onMovieClick }) {
  const rowRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);

  const scroll = (direction) => {
    const container = rowRef.current;
    const scrollAmount = container.clientWidth * 0.8;
    container.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
  };

  const handleScroll = () => {
    if (rowRef.current) {
      setShowLeft(rowRef.current.scrollLeft > 10);
    }
  };

  if (!movies || movies.length === 0) return null;

  return (
    <div className="movie-row">
      <h2 className="row-title">{title}</h2>
      <div className="row-container">
        {showLeft && (
          <button className="scroll-btn scroll-left" onClick={() => scroll('left')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
            </svg>
          </button>
        )}
        <div className="row-posters" ref={rowRef} onScroll={handleScroll}>
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} onClick={() => onMovieClick(movie)} />
          ))}
        </div>
        <button className="scroll-btn scroll-right" onClick={() => scroll('right')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default MovieRow;
