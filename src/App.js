import React, { useState } from 'react';
import './index.css';
import moviesData from './movies.json';
import Modal from 'react-modal';

// Bind modal to the app element
Modal.setAppElement('#root');

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [currentTrailerUrl, setCurrentTrailerUrl] = useState('');
  const [hoveredMovie, setHoveredMovie] = useState(null);

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleLanguageChange = (e) => {
    setSelectedLanguage(e.target.value);
  };

  const openModal = (trailerUrl) => {
    setCurrentTrailerUrl(trailerUrl);
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
    setCurrentTrailerUrl('');
  };

  // ✅ Updated filter condition for language
  const filteredMovies = moviesData.filter((movie) => {
    const matchesSearch = movie.Title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLanguage =
      selectedLanguage === 'All' ||
      movie.Language.toLowerCase().trim() === selectedLanguage.toLowerCase().trim();
    return matchesSearch && matchesLanguage;
  });

  return (
    <div className="App">
      <h1>🎬 Movie Search with Trailers</h1>

      <input
        type="text"
        placeholder="Search for a movie..."
        value={searchTerm}
        onChange={handleInputChange}
        className="search-input"
      />

      <select
        value={selectedLanguage}
        onChange={handleLanguageChange}
        className="language-select"
      >
        <option value="All">All Languages</option>
        <option value="English">English</option>
        <option value="Hindi">Hindi</option>
        <option value="Marathi">Marathi</option>
      </select>

      <div className="movie-list">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <div
              key={movie.imdbID}
              className="movie-card"
              onMouseEnter={() => setHoveredMovie(movie)}
              onMouseLeave={() => setHoveredMovie(null)}
            >
              <img src={movie.Poster} alt={movie.Title} />
              <h3>{movie.Title}</h3>
              <p>{movie.Year}</p>
              <p><strong>{movie.Language}</strong></p>

              {movie.Trailer && (
                <button onClick={() => openModal(movie.Trailer)}>
                  Watch Trailer
                </button>
              )}
            </div>
          ))
        ) : (
          <p>No results found.</p>
        )}
      </div>

      {hoveredMovie && (
        <div className="hover-preview">
          <div className="hover-box">
            <img src={hoveredMovie.Poster} alt={hoveredMovie.Title} className="hover-poster" />
            <div className="hover-details">
              <h2>{hoveredMovie.Title} ({hoveredMovie.Year})</h2>
              <p><strong>Director:</strong> {hoveredMovie.Director}</p>
              <p><strong>Actors:</strong> {hoveredMovie.Actors}</p>
              <p><strong>Genre:</strong> {hoveredMovie.Genre}</p>
              <p><strong>Language:</strong> {hoveredMovie.Language}</p>
              <p><strong>Plot:</strong> {hoveredMovie.Plot}</p>
            </div>
          </div>
        </div>
      )}

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        contentLabel="Movie Trailer"
        className="modal-content"
        overlayClassName="modal-overlay"
      >
        <button onClick={closeModal} className="close-btn">×</button>
        <div className="video-wrapper">
          <iframe
            src={`${currentTrailerUrl}?autoplay=1&controls=1`}
            title="Movie Trailer"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </Modal>
    </div>
  );
}

export default App;
