import './About.css';

const countryFacts = [
  {
    id: 'jp',
    countryName: 'Japan',
    capital: 'Tokyo',
    population: '125 Million',
    interestingFact: 'Japan has one of the highest life expectancies in the world and consists of over 6,800 islands.'
  },
  {
    id: 'br',
    countryName: 'Brazil',
    capital: 'Brasília',
    population: '214 Million',
    interestingFact: 'Brazil is home to the Amazon River, the second longest river in the world, and possesses the greatest biodiversity.'
  },
  {
    id: 'ca',
    countryName: 'Canada',
    capital: 'Ottawa',
    population: '38 Million',
    interestingFact: 'Canada has more lakes than the rest of the world combined, with over 2 million lakes.'
  },
  {
    id: 'eg',
    countryName: 'Egypt',
    capital: 'Cairo',
    population: '104 Million',
    interestingFact: 'The Great Pyramid of Giza in Egypt is the only remaining wonder of the ancient world.'
  },
  {
    id: 'au',
    countryName: 'Australia',
    capital: 'Canberra',
    population: '25 Million',
    interestingFact: 'Australia is the only continent covered by a single country and has more kangaroos than humans.'
  },
  {
    id: 'is',
    countryName: 'Iceland',
    capital: 'Reykjavik',
    population: '366 Thousand',
    interestingFact: 'Iceland is known as the "Land of Fire and Ice" due to its numerous volcanoes and glaciers, and it runs almost entirely on renewable energy.'
  }
];

export default function About() {
  return (
    <section className="about-section container">
      <div className="about-header">
        <h2>Fascinating World Facts</h2>
        <p>Discover unique characteristics of nations across the globe.</p>
      </div>

      <div className="facts-grid">
        {countryFacts.map((country) => (
          <div key={country.id} className="fact-card">
            <h3>{country.countryName}</h3>
            <div className="fact-stats">
              <p><strong>Capital:</strong> {country.capital}</p>
              <p><strong>Population:</strong> {country.population}</p>
            </div>
            <p className="fact-text">{country.interestingFact}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
