import { useEffect, useState } from 'react';
import { getMovieDetails } from '../api/omdb';
import './MovieModal.css';

function MovieModal({ movie, onClose }) {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    if (movie?.imdbID) {
      getMovieDetails(movie.imdbID).then(setDetails);
    }
  }, [movie]);

  if (!movie) return null;

  const data = details || movie;
  const poster = data.Poster && data.Poster !== 'N/A' ? data.Poster : null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>

        {poster && (
          <div className="modal-hero" style={{ backgroundImage: `url(${poster.replace('SX300', 'SX800')})` }}>
            <div className="modal-hero-overlay" />
            <div className="modal-hero-info">
              <h2>{data.Title}</h2>
              <div className="modal-buttons">
                <button className="btn-play">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="black"><polygon points="5,3 19,12 5,21" /></svg>
                  Play
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="modal-details">
          <div className="modal-main">
            <div className="modal-meta-row">
              {data.imdbRating && data.imdbRating !== 'N/A' && (
                <span className="meta-rating">{data.imdbRating}/10</span>
              )}
              <span className="meta-year">{data.Year}</span>
              {data.Runtime && data.Runtime !== 'N/A' && <span className="meta-runtime">{data.Runtime}</span>}
              {data.Rated && data.Rated !== 'N/A' && <span className="meta-rated">{data.Rated}</span>}
            </div>
            <p className="modal-plot">
              {data.Plot && data.Plot !== 'N/A' ? data.Plot : 'No plot available.'}
            </p>
          </div>
          <div className="modal-sidebar">
            {data.Genre && data.Genre !== 'N/A' && (
              <p><span className="meta-label">Genres:</span> {data.Genre}</p>
            )}
            {data.Director && data.Director !== 'N/A' && (
              <p><span className="meta-label">Director:</span> {data.Director}</p>
            )}
            {data.Actors && data.Actors !== 'N/A' && (
              <p><span className="meta-label">Cast:</span> {data.Actors}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
