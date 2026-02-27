import { useState } from 'react';
import './MovieCard.css';

function MovieCard({ movie, onClick }) {
  const [hovered, setHovered] = useState(false);
  const poster = movie.Poster && movie.Poster !== 'N/A'
    ? movie.Poster
    : 'https://via.placeholder.com/300x450/1a1a2e/e5e5e5?text=No+Poster';

  return (
    <div
      className={`movie-card ${hovered ? 'hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      <img src={poster} alt={movie.Title} loading="lazy" />
      {hovered && (
        <div className="card-overlay">
          <div className="card-info">
            <h4>{movie.Title}</h4>
            <span className="card-year">{movie.Year}</span>
          </div>
          <div className="card-actions">
            <button className="card-btn play-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                <polygon points="5,3 19,12 5,21" />
              </svg>
            </button>
            <button className="card-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
            <button className="card-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z"/>
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieCard;
