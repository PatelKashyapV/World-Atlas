import { useEffect, useState, useTransition } from 'react';
import { getCountriesData } from '../api/PostApi';
import CountryCard from '../components/CountryCard';
import './CountryIndex.css';

export default function CountryIndex() {
  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Filtering and Sorting States
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('asc');

  useEffect(() => {
    startTransition(async () => {
      try {
        const res = await getCountriesData();
        setCountries(res.data);
      } catch (error) {
        console.error("Error fetching countries:", error);
      } finally {
        setIsLoading(false);
      }
    });
  }, []);

  // Filter Logic
  const filteredCountries = countries.filter((country) => {
    const matchesSearch = country.name.common.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = regionFilter === 'all' || country.region.toLowerCase() === regionFilter.toLowerCase();
    return matchesSearch && matchesRegion;
  });

  // Sorting Logic
  const sortedCountries = [...filteredCountries].sort((a, b) => {
    if (sortOrder === 'asc') {
      return a.name.common.localeCompare(b.name.common);
    } else {
      return b.name.common.localeCompare(a.name.common);
    }
  });

  if (isLoading || isPending) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <section className="country-section container">
      {/* Controls: Search, Select, Sort */}
      <div className="filters-container">
        <input 
          type="text" 
          placeholder="Search country..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />

        <select 
          value={regionFilter} 
          onChange={(e) => setRegionFilter(e.target.value)}
          className="region-select"
        >
          <option value="all">All Regions</option>
          <option value="africa">Africa</option>
          <option value="americas">Americas</option>
          <option value="asia">Asia</option>
          <option value="europe">Europe</option>
          <option value="oceania">Oceania</option>
        </select>

        <div className="sort-buttons">
          <button 
            className={`sort-btn ${sortOrder === 'asc' ? 'active' : ''}`}
            onClick={() => setSortOrder('asc')}
          >
            Ascending
          </button>
          <button 
            className={`sort-btn ${sortOrder === 'desc' ? 'active' : ''}`}
            onClick={() => setSortOrder('desc')}
          >
            Descending
          </button>
        </div>
      </div>

      {regionFilter !== 'all' && (
        <div className="selected-region-text">
          {regionFilter.charAt(0).toUpperCase() + regionFilter.slice(1)}
        </div>
      )}

      <div className="country-grid">
        {sortedCountries.length > 0 ? (
          sortedCountries.map((country, index) => (
            <CountryCard country={country} key={index} />
          ))
        ) : (
          <p className="no-results">No countries found.</p>
        )}
      </div>
    </section>
  );
}
