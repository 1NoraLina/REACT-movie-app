import "../css/MovieCard.css";
import { useFavorites } from "../FavoritesContext";

function MovieCard({ movie }) {
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  
  const favorite = isFavorite(movie.id);

  function onFavoriteClick(e) {
    e.stopPropagation();
    console.log("Heart clicked! Movie:", movie.title);
    console.log("Is favorite before click:", favorite);
    if (favorite) {
      removeFromFavorites(movie.id);
      console.log("Removed from favorites");
    } else {
      addToFavorites(movie);
      console.log("Added to favorites");
    }
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x450?text=No+Image';
          }}
        />
        <div className="movie-overlay">
          <button 
            className={`favorite-btn ${favorite ? 'favorited' : ''}`}
            onClick={onFavoriteClick}
          >
            ♥
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.split("-")[0]}</p>
      </div>
    </div>
  );
}

export default MovieCard;