import { useEffect, useState, useTransition } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { getCountryData } from '../api/PostApi';
import './CountryDetails.css';

export default function CountryDetails() {
  const { id } = useParams();
  const [isPending, startTransition] = useTransition();
  const [country, setCountry] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    startTransition(async () => {
      try {
        const res = await getCountryData(id);
        if (res.data && res.data.length > 0) {
          setCountry(res.data[0]);
        }
      } catch (error) {
        console.error("Error fetching country details:", error);
      } finally {
        setIsLoading(false);
      }
    });
  }, [id]);

  if (isLoading || isPending) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!country) {
    return (
      <div className="container error-container">
        <h2>Country not found</h2>
        <Link to="/country" className="btn">Go Back</Link>
      </div>
    );
  }

  return (
    <section className="country-details-section container">
      <Link to="/country" className="btn back-btn">
        <FiArrowLeft /> Go Back
      </Link>

      <div className="details-container">
        <div className="details-flag">
          <img src={country.flags?.svg || country.flags?.png} alt={`Flag of ${country.name?.common}`} />
        </div>

        <div className="details-content">
          <h2>{country.name?.common}</h2>

          <div className="details-grid">
            <div className="details-col">
              <p><strong>Native Name:</strong> {
                country.name?.nativeName 
                  ? Object.values(country.name.nativeName)[0]?.common 
                  : country.name?.common
              }</p>
              <p><strong>Population:</strong> {country.population?.toLocaleString()}</p>
              <p><strong>Region:</strong> {country.region}</p>
              <p><strong>Sub Region:</strong> {country.subregion}</p>
              <p><strong>Capital:</strong> {country.capital?.[0]}</p>
            </div>

            <div className="details-col">
              <p><strong>Top Level Domain:</strong> {country.tld?.[0]}</p>
              <p><strong>Currencies:</strong> {
                country.currencies 
                  ? Object.values(country.currencies).map(c => c.name).join(', ') 
                  : 'N/A'
              }</p>
              <p><strong>Languages:</strong> {
                country.languages 
                  ? Object.values(country.languages).join(', ') 
                  : 'N/A'
              }</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
