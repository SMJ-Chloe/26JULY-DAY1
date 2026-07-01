const API_KEY = "5bccf15eff992bc40b0234d11b84356c";
const API_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1`;
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
const BACKDROP_BASE = "https://image.tmdb.org/t/p/original";

const moviesGrid = document.getElementById("movies-grid");
const heroTitle = document.getElementById("hero-title");
const heroOverview = document.getElementById("hero-overview");
const heroSection = document.getElementById("hero");

function formatReleaseDate(dateStr) {
  if (!dateStr) return "개봉일 미정";
  const date = new Date(`${dateStr}T00:00:00`);
  return date.toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function createMovieCard(movie) {
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE}${movie.poster_path}`
    : "https://via.placeholder.com/300x450/333/999?text=No+Image";

  const card = document.createElement("article");
  card.className = "movie-card";
  card.innerHTML = `
    <img
      class="movie-card__poster"
      src="${posterUrl}"
      alt="${movie.title} 포스터"
      loading="lazy"
    />
    <div class="movie-card__info">
      <h3 class="movie-card__title">${movie.title}</h3>
      <p class="movie-card__date">${formatReleaseDate(movie.release_date)}</p>
      <p class="movie-card__rating">⭐ ${movie.vote_average.toFixed(1)}</p>
    </div>
  `;

  card.addEventListener("click", () => setHero(movie));
  return card;
}

function setHero(movie) {
  heroTitle.textContent = movie.title;
  heroOverview.textContent = movie.overview || "줄거리 정보가 없습니다.";

  if (movie.backdrop_path) {
    heroSection.style.backgroundImage = `url(${BACKDROP_BASE}${movie.backdrop_path})`;
  }
}

function showError(message) {
  moviesGrid.innerHTML = `<p class="error">${message}</p>`;
  heroTitle.textContent = "오류 발생";
  heroOverview.textContent = message;
}

async function fetchMovies() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`API 요청 실패 (${response.status})`);
    }

    const data = await response.json();
    const movies = data.results;

    if (!movies || movies.length === 0) {
      showError("현재 상영 중인 영화가 없습니다.");
      return;
    }

    moviesGrid.innerHTML = "";
    movies.forEach((movie) => {
      moviesGrid.appendChild(createMovieCard(movie));
    });

    setHero(movies[0]);
  } catch (error) {
    showError(`영화를 불러오지 못했습니다: ${error.message}`);
  }
}

fetchMovies();
