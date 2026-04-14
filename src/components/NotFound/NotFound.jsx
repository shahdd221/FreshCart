import { Link } from "react-router-dom";


export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="container text-center">
        <div className="code">404</div>
        <h2 className="fw-bold mt-2 mb-3">Page Not Found</h2>
        <p className="text-muted mb-4" style={{ maxWidth: 400, margin: "0 auto 2rem" }}>
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/home" className="btn btn-main px-5 py-3 fw-bold rounded-pill">
          <i className="fas fa-home me-2"></i>Go Back Home
        </Link>
      </div>
    </div>
  );
}
