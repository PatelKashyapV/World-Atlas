import { useRouteError, Link } from 'react-router-dom';
import { FiAlertTriangle, FiHome } from 'react-icons/fi';
import './ErrorPage.css';

export default function ErrorPage() {
  const error = useRouteError();
  console.error("Routing Error:", error);

  return (
    <div className="error-page-container container">
      <FiAlertTriangle size={80} className="error-icon" />
      <h1>Oops! Something went wrong.</h1>
      
      <p className="error-message">
        {error.status === 404 ? "We couldn't find the page you were looking for." : "An unexpected error has occurred."}
      </p>

      {(error.statusText || error.message) && (
        <div className="error-details">
          <p><i>{error.statusText || error.message}</i></p>
        </div>
      )}

      <Link to="/" className="btn error-btn">
        <FiHome /> Back to Home
      </Link>
    </div>
  );
}
