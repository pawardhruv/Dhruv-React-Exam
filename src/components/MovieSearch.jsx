import React, { useState } from 'react';

const SEARCH_DATA = [
    { id: 1, title: "The Avengers", rating: "8.0", genre: "Action, Sci-Fi", img: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400" },
    { id: 2, title: "The Dark Knight", rating: "9.0", genre: "Action, Drama", img: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400" },
    { id: 3, title: "Inception", rating: "8.8", genre: "Sci-Fi, Action", img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400" },
    { id: 4, title: "Iron Man", rating: "7.9", genre: "Action, Sci-Fi", img: "https://imgs.search.brave.com/egkYV3Df1GWj39uLPONYVA2QFpRchRbSOjwodwDgFHo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXQuY29t/L3cvZnVsbC82Lzkv/Zi8zMTk5ODMtMzg0/MHgyMTYwLWRlc2t0/b3AtNGstaXJvbi1t/YW4tYmFja2dyb3Vu/ZC5qcGc" },
    { id: 5, title: "Spiderman: No Way Home", rating: "8.2", genre: "Action, Adventure", img: "https://imgs.search.brave.com/Uza-SIgk7aSg4FCxOvQE5eYS77UfaHoImhcQSpgmmlY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMwLnNyY2RuLmNv/bS93b3JkcHJlc3Mv/d3AtY29udGVudC91/cGxvYWRzLzIwMjUv/MDUvdG9tLWhvbGxh/bmQtcy1zcGlkZXIt/bWFuLXVwc2V0LWFu/ZC1kZXRlcm1pbmVk/LWluLW5vLXdheS1o/b21lLmpwZz9xPTUw/JmZpdD1jcm9wJnc9/NDgwJmRwcj0xLjU" }]

const MovieSearch = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedMovie, setSelectedMovie] = useState(null);

    
    const filteredMovies = SEARCH_DATA.filter(movie => 
        movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container my-4">
        
            <div className="card p-4 shadow-sm mb-4">
                <h4 className="mb-3 text-secondary">🔎 Search Movie Section</h4>
                <div className="form-group">
                    <input 
                        type="text" 
                        className="form-control form-control-lg" 
                        placeholder="Search movie name here..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            
            {selectedMovie && (
                <div className="card my-4 p-3 border-success bg-light shadow-sm">
                    <div className="d-flex justify-content-between align-items-center">
                        <div>
                            <h3 className="text-success">{selectedMovie.title}</h3>
                            <p className="mb-1"><strong>Genre:</strong> {selectedMovie.genre}</p>
                            <p className="mb-0"><strong>Rating:</strong> ⭐ {selectedMovie.rating}/10</p>
                        </div>
                        <button className="btn btn-outline-danger btn-sm" onClick={() => setSelectedMovie(null)}>Close X</button>
                    </div>
                </div>
            )}

            
            <div className="row">
                {filteredMovies.length > 0 ? (
                    filteredMovies.map(movie => (
                        <div className="col-md-4 mb-4" key={movie.id}>
                            <div className="card h-100 shadow-sm">
                                <img src={movie.img} className="card-img-top" alt={movie.title} style={{ height: '180px', objectFit: 'cover' }} />
                                <div className="card-body d-flex flex-column justify-content-between">
                                    <h5 className="card-title text-truncate">{movie.title}</h5>
                                    <div>
                                        <p className="card-text text-muted mb-2">Rating: {movie.rating}/10</p>
                                        <button className="btn btn-primary btn-sm btn-block" onClick={() => setSelectedMovie(movie)}>
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-12 text-center my-4">
                        <div className="alert alert-danger">No results found for "{searchTerm}"</div>
                    </div>
                )}
            </div>
        </div>
    );
};

