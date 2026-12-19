function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <img
        src={movie.posterUrl}
        alt={movie.title}
        className="movie-poster"
      />
      <div className="movie-title">{movie.title}</div>
    </article>
  )
}

export default MovieCard