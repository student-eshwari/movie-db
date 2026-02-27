import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import MovieRow from './components/MovieRow';
import MovieModal from './components/MovieModal';
import { searchMovies, getMovieDetails, MOVIE_CATEGORIES, HERO_SEARCHES } from './api/omdb';
import './App.css';

function App() {
  const [heroMovie, setHeroMovie] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const heroQuery = HERO_SEARCHES[Math.floor(Math.random() * HERO_SEARCHES.length)];
        const heroResults = await searchMovies(heroQuery);
        if (heroResults.length > 0) {
          const details = await getMovieDetails(heroResults[0].imdbID);
          setHeroMovie(details);
        }

        const categoryResults = await Promise.all(
          MOVIE_CATEGORIES.map(async (cat) => {
            const movies = await searchMovies(cat.query);
            return { title: cat.title, movies };
          })
        );
        setCategories(categoryResults);
      } catch (err) {
        console.error('Failed to fetch movies:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleSearch = async (query) => {
    const results = await searchMovies(query);
    if (results.length > 0) {
      setCategories([{ title: `Results for "${query}"`, movies: results }]);
      const details = await getMovieDetails(results[0].imdbID);
      setHeroMovie(details);
    }
  };

  const handleMovieClick = async (movie) => {
    const details = await getMovieDetails(movie.imdbID);
    setSelectedMovie(details || movie);
  };

  return (
    <div className="app">
      <Navbar onSearch={handleSearch} />
      <HeroBanner movie={heroMovie} />
      <div className="rows-container">
        {loading && (
          <div className="loading-indicator">
            <div className="spinner" />
            <p>Loading movies...</p>
          </div>
        )}
        {categories.map((cat, idx) => (
          <MovieRow
            key={`${cat.title}-${idx}`}
            title={cat.title}
            movies={cat.movies}
            onMovieClick={handleMovieClick}
          />
        ))}
      </div>
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
}

export default App;
