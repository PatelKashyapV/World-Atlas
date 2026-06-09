import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import './CountryCard.css';

export default function CountryCard({ country }) {
  const { name, population, region, capital, flags } = country;

  return (
    <div className="country-card">
      <div className="card-flag">
        <img src={flags?.svg || flags?.png} alt={`Flag of ${name?.common}`} loading="lazy" />
      </div>
      <div className="card-content">
        <h3 className="card-title">{name?.common?.length > 15 ? `${name.common.substring(0, 15)}...` : name?.common}</h3>
        <div className="card-stats">
          <p><strong>Population:</strong> {population?.toLocaleString()}</p>
          <p><strong>Region:</strong> {region}</p>
          <p><strong>Capital:</strong> {capital?.[0] || 'N/A'}</p>
        </div>
        <Link to={`/country/${name?.common}`} className="btn read-more-btn">
          Read More <FiArrowRight />
        </Link>
      </div>
    </div>
  );
}
