import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import PropertyCard from './components/PropertyCard';
import './index.css';

// Backend API URL - uses environment variable if set, otherwise falls back to deployed backend
const API_URL = import.meta.env.VITE_API_URL || 'https://roof-hunt-txbt.vercel.app';

function App() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useState({
    type: '',
    city: '',
    property_type: '',
    min_price: '',
    max_price: ''
  });

  const fetchProperties = async () => {
    setLoading(true);
    setError(null);
    try {
      // Build query string
      const queryParts = [];
      Object.keys(searchParams).forEach(key => {
        if (searchParams[key] !== '') {
          queryParts.push(`${key}=${encodeURIComponent(searchParams[key])}`);
        }
      });
      const queryString = queryParts.length > 0 ? `?${queryParts.join('&')}` : '';
      
      const response = await fetch(`${API_URL}/properties${queryString}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      });
      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}: ${response.statusText}`);
      }
      const data = await response.json();
      setProperties(data);
    } catch (err) {
      console.error("Failed to fetch properties:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleSearch = () => {
    fetchProperties();
  };

  return (
    <div className="app-container">
      <Navbar />
      
      <main className="main-content">
        <section className="hero">
          <h1>Find Your Dream Property in India</h1>
          <p>Discover the best flats and houses for rent or sale in top cities.</p>
        </section>
        
        <div className="container">
          <SearchBar 
            searchParams={searchParams} 
            onSearchChange={setSearchParams} 
            onSearch={handleSearch} 
          />
          
          {loading ? (
            <div className="loader">Loading properties...</div>
          ) : error ? (
            <div className="no-results">
              <h2>Connection Error</h2>
              <p>Could not load properties. Please try again later.</p>
              <button className="search-btn" onClick={fetchProperties} style={{ margin: '1rem auto' }}>
                Retry
              </button>
            </div>
          ) : properties.length > 0 ? (
            <div className="property-grid">
              {properties.map(property => (
                <PropertyCard key={property.id || property._id} property={property} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <h2>No Properties Found</h2>
              <p>Try adjusting your search filters to find what you're looking for.</p>
            </div>
          )} 
        </div>
      </main>
    </div>
  );
}

export default App;
