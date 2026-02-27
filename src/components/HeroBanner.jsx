import './HeroBanner.css';

function HeroBanner({ movie }) {
  if (!movie) return <div className="hero-banner hero-loading" />;

  const rating = movie.imdbRating && movie.imdbRating !== 'N/A' ? movie.imdbRating : '8.5';

  return (
    <div
      className="hero-banner"
      style={{
        backgroundImage: movie.Poster && movie.Poster !== 'N/A'
          ? `url(${movie.Poster.replace('SX300', 'SX1200')})`
          : 'linear-gradient(135deg, #1a1a2e, #16213e)',
      }}
    >
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="hero-badge">N SERIES</span>
        <h1 className="hero-title">{movie.Title}</h1>
        <div className="hero-meta">
          <span className="hero-rating">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#46d369">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            {rating}/10
          </span>
          <span className="hero-year">{movie.Year}</span>
          {movie.Runtime && movie.Runtime !== 'N/A' && (
            <span className="hero-runtime">{movie.Runtime}</span>
          )}
        </div>
        <p className="hero-plot">
          {movie.Plot && movie.Plot !== 'N/A'
            ? movie.Plot.length > 200 ? movie.Plot.slice(0, 200) + '...' : movie.Plot
            : 'An exciting story awaits you. Start watching now on Kodflix.'}
        </p>
        <div className="hero-buttons">
          <button className="btn-play">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="black">
              <polygon points="5,3 19,12 5,21" />
            </svg>
            Play
          </button>
          <button className="btn-info">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            More Info
          </button>
        </div>
      </div>
      <div className="hero-fade-bottom" />
    </div>
  );
}

export default HeroBanner;
