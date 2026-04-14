import { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";
import { CartContext } from "../../context/CartContext";


export default function Navbar() {
  const { userToken, setUserToken } = useContext(UserContext);
  const { cartCount } = useContext(CartContext);
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("userToken");
    setUserToken(null);
    navigate("/login");
  }

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <i className="fas fa-shopping-cart text-success fs-4"></i>
          <span className="fw-bold fs-4" style={{ color: "#0aad0a" }}>FreshCart</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          {userToken && (
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link" to="/home">Home</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/products">Products</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/categories">Categories</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/brands">Brands</NavLink>
              </li>
            </ul>
          )}

          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
            {userToken ? (
              <>
                <li className="nav-item me-2">
                  <NavLink className="nav-link" to="/wishlist">
                    <i className="far fa-heart fs-5"></i>
                  </NavLink>
                </li>
                <li className="nav-item me-2">
                  <NavLink className="nav-link cart-icon" to="/cart">
                    <i className="fas fa-shopping-cart fs-5"></i>
                    {cartCount > 0 && (
                      <span className="cart-badge">{cartCount}</span>
                    )}
                  </NavLink>
                </li>
                <li className="nav-item">
                  <button onClick={logout} className="btn btn-outline-danger btn-sm rounded-pill px-3">
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/login">Login</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/register">
                    <span className="btn btn-main btn-sm rounded-pill px-3">Register</span>
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
