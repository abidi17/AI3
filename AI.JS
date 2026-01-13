const API_KEY = 'YOUR_TMDB_API_KEY'; // Replace with your TMDb API key
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_PATH = 'https://image.tmdb.org/t/p/w500';
const moviesContainer = document.getElementById('movies-container');
const searchInput = document.getElementById('search');

async function fetchMovies(url) {
  const res = await fetch(url);
  const data = await res.json();
  return data.results;
}

function createMovieCard(movie) {
  const card = document.createElement('div');
  card.className = 'movie-card';
  
  card.innerHTML = `
    <img src="${movie.poster_path ? IMG_PATH + movie.poster_path : 'https://via.placeholder.com/200x300'}" alt="${movie.title}">
    <h3>${movie.title}</h3>
    <p>⭐ ${movie.vote_average}</p>
  `;
  
  card.onclick = () => alert(`${movie.title} (${movie.release_date})`);
  return card;
}

function displayMovies(movies) {
  moviesContainer.innerHTML = '';
  movies.forEach(movie => moviesContainer.appendChild(createMovieCard(movie)));
}

async function loadPopularMovies() {
  const movies = await fetchMovies(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`);
  displayMovies(movies);
}

searchInput.addEventListener('keyup', async (e) => {
  const query = e.target.value;
  if (query) {
    const movies = await fetchMovies(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
    displayMovies(movies);
  } else {
    loadPopularMovies();
  }
});

// Load popular movies on page load
loadPopularMovies();
