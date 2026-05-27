import React from 'react';
import Navbar from './components/Navbar';
import MovieSearch from './components/MovieSearch';

function App() {
  return (
    <div className="bg-dark min-vh-100 pb-5" style={{ backgroundColor: '#121212' }}>
      <Navbar />
      <MovieSearch />
    </div>
  );
}

export default App;