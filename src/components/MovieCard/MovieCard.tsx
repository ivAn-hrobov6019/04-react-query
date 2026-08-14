import type { Movie } from "../../types/movie";
import css from "./MovieCard.module.css";

interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
}

export default function MovieCard({ movie, onClick }: MovieCardProps) {
  return (
    <div className={css.card} onClick={onClick}>
      {movie.poster_path ? (
        <img
          className={css.image}
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
      ) : (
        <div className={css.noImage}>No Image</div>
      )}
      <h3 className={css.title}>{movie.title}</h3>
    </div>
  );
}
