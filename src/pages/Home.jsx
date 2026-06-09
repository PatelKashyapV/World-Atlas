import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import './Home.css';

export default function Home() {
  return (
    <section className="hero-section container">
      <div className="hero-content">
        <h1 className="hero-title">
          Explore the World with <span>Atlas</span>
        </h1>
        <p className="hero-description">
          Discover fascinating facts, detailed statistics, and beautiful flags from every country around the globe. Your journey starts here.
        </p>
        <Link to="/country" className="btn hero-btn">
          Start Exploring <FiArrowRight />
        </Link>
      </div>
      <div className="hero-image-wrapper">
        <img 
          src="https://images.unsplash.com/photo-1614531341773-3bff8b7cb3f2?q=80&w=1024&auto=format&fit=crop" 
          alt="Earth" 
          className="hero-image"
          style={{ borderRadius: "50%", boxShadow: "0 0 40px rgba(47, 129, 247, 0.4)" }}
          onError={(e) => {
            e.target.style.display = 'none'; // Hide if failed
          }}
        />
      </div>
    </section>
  );
}
