import React, { useState } from 'react';


const YOUR_MOVIES = [
    { id: 1, 
        
        title: "The Dark Knight", 
        rating: "9.0", 
        genre: "Action, Drama", 
        date: "2008-07-18", 
        desc: "When the menace known as the Joker wreaks havoc, Batman must accept one of the greatest tests.", 
        img: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400" },

    { id: 2, 
        title: "Inception", rating: "8.8", 
        genre: "Sci-Fi, Action", 
        date: "2010-07-16", 
        desc: "A thief who steals corporate secrets through the use of dream-sharing technology is given an inverse task.", 
        img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400" },

    { id: 3, 
        title: "Interstellar", 
        rating: "8.6", 
        genre: "Sci-Fi, Adventure", 
        date: "2014-11-07", 
        desc: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", 
        img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400" },

    { id: 4, 
        title: "Avatar: The Way of Water", 
        rating: "7.6", 
        genre: "Sci-Fi, Fantasy", 
        date: "2022-12-16", 
        desc: "Jake Sully lives with his newfound family formed on the extraterrestrial moon of Pandora.", 
        img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400" },

     { id: 5, 
        title: "The House On Haunted Grounds", 
        rating: "7.6", 
        genre: "", 
        date: "2026-01-01", 
        desc: "They walked into a haunted house with a history of possession and murder. The victims never came out, but the footage did..", 
        img: "https://m.media-amazon.com/images/M/MV5BZmM4MzY1OTQtMDhiNy00MzdhLTliNzQtY2QzZTJkMDhjZjlmXkEyXkFqcGc@._V1_FMjpg_UY719_.jpg" },
];

const MovieList = () => {
    const [selectedMovie, setSelectedMovie] = useState(null);

    return (
        <div className="container">
        
            {selectedMovie && (
                <div className="card my-4 p-3 border-primary bg-light shadow-sm">
                    <div className="row">
                        <div className="col-md-8">
                            <h2 className="text-primary">{selectedMovie.title}</h2>
                            <p><strong>Genre:</strong> {selectedMovie.genre} | <strong>Release Date:</strong> {selectedMovie.date}</p>
                            <p><strong>Rating:</strong> ⭐ {selectedMovie.rating}/10</p>
                            <p>{selectedMovie.desc}</p>
                            <button className="btn btn-secondary btn-sm" onClick={() => setSelectedMovie(null)}>Close Details</button>
                        </div>
                    </div>
                </div>
            )}

        
            <h3 className="mb-4 text-secondary">Trending & Popular Movies</h3>
            <div className="row">
                {YOUR_MOVIES.map(movie => (
                    <div className="col-md-3 mb-4" key={movie.id}>
                        <div className="card h-100 shadow-sm">
                            <img src={movie.img} className="card-img-top" alt={movie.title} style={{height: '200px', objectFit: 'cover'}} />
                            <div className="card-body d-flex flex-column justify-content-between">
                                <h5 className="card-title text-truncate">{movie.title}</h5>
                                <div>
                                    <p className="card-text text-muted mb-2">Rating: {movie.rating}/10</p>
                                    <button className="btn btn-outline-primary btn-sm btn-block" onClick={() => setSelectedMovie(movie)}>
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MovieList;