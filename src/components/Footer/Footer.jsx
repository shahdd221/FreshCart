import { Link } from "react-router-dom";


export default function Footer() {
  return (
    <footer className="mt-0">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center gap-2 mb-3">
              <i className="fas fa-shopping-cart text-success fs-4"></i>
              <span className="fw-bold fs-4 text-white">FreshCart</span>
            </div>
            <p className="text-secondary" style={{ fontSize: "0.9rem", lineHeight: "1.7" }}>
              Your one-stop shop for everything you need. Quality products, fast delivery, and great prices.
            </p>
            <div className="social-links mt-3">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5>Shop</h5>
            <Link to="/products">All Products</Link>
            <Link to="/categories">Categories</Link>
            <Link to="/brands">Brands</Link>
            <Link to="/wishlist">Wishlist</Link>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5>Account</h5>
            <Link to="/login">Sign In</Link>
            <Link to="/register">Register</Link>
            <Link to="/cart">My Cart</Link>
          </div>

          <div className="col-lg-4 col-md-6">
            <h5>Newsletter</h5>
            <p style={{ fontSize: "0.9rem", color: "#aaa", marginBottom: "16px" }}>
              Subscribe to get updates on our latest offers.
            </p>
            <div className="input-group">
              <input
                type="email"
                className="form-control"
                placeholder="Your email address"
                style={{ borderRadius: "8px 0 0 8px", border: "none", fontSize: "0.9rem" }}
              />
              <button
                className="btn"
                style={{ background: "#0aad0a", color: "white", borderRadius: "0 8px 8px 0", fontWeight: 600 }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom d-flex flex-wrap justify-content-between align-items-center">
          <span>© 2024 FreshCart. All rights reserved.</span>
          <div className="d-flex gap-3 mt-2 mt-md-0">
            <span style={{ fontSize: "0.8rem" }}>Privacy Policy</span>
            <span style={{ fontSize: "0.8rem" }}>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
