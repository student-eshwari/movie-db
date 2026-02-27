const API_KEY = '18205bf9';
const BASE_URL = 'https://www.omdbapi.com';

export async function searchMovies(query) {
  const res = await fetch(`${BASE_URL}/?apikey=${API_KEY}&s=${encodeURIComponent(query)}&type=movie`);
  const data = await res.json();
  if (data.Response === 'True') return data.Search;
  return [];
}

export async function getMovieDetails(imdbID) {
  const res = await fetch(`${BASE_URL}/?apikey=${API_KEY}&i=${imdbID}&plot=full`);
  const data = await res.json();
  if (data.Response === 'True') return data;
  return null;
}

export const MOVIE_CATEGORIES = [
  { title: 'Trending Now', query: 'action' },
  { title: 'New This Week', query: 'thriller' },
  { title: 'Popular on Kodflix', query: 'drama' },
  { title: 'Comedies', query: 'comedy' },
  { title: 'Sci-Fi Adventures', query: 'sci-fi' },
  { title: 'Horror', query: 'horror' },
];

export const HERO_SEARCHES = ['Money Heist', 'Breaking Bad', 'Inception', 'The Dark Knight', 'Avengers'];
