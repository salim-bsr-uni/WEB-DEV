
import './App.css'

import { popularMovies } from './data/movie'
import MovieCard from './components/MovieCard'

function App() {
  return (
    <div className="page">
      <header className="header">
        <h1>Films Populaires</h1>
      </header>

      <main className="movies-grid">
        {popularMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </main>
    </div>
  )
}

export default App