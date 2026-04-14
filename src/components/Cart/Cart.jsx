import { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";


export default function Cart() {
  const [cartData, setCartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const { getCartItems, updateCartItem, removeCartItem, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  async function fetchCart() {
    const data = await getCartItems();
    setCartData(data);
    setLoading(false);
  }

  async function handleUpdate(productId, count) {
    if (count < 1) return;
    setUpdatingId(productId);
    const data = await updateCartItem(productId, count);
    if (data) setCartData(data);
    setUpdatingId(null);
  }

  async function handleRemove(productId) {
    setUpdatingId(productId);
    const data = await removeCartItem(productId);
    if (data) setCartData(data);
    setUpdatingId(null);
  }

  async function handleClear() {
    await clearCart();
    setCartData(null);
  }

  useEffect(() => { fetchCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
   }, []);

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border"></div>
        <p style={{ color: "#0aad0a", fontWeight: 600 }}>Loading Cart...</p>
      </div>
    );
  }

  if (!cartData || cartData.numOfCartItems === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-state">
            <i className="fas fa-shopping-cart"></i>
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <Link to="/products" className="btn btn-main">Start Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  const { products, totalCartPrice } = cartData.data;

  return (
    <div className="cart-page">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="section-title mb-0">Shopping Cart</h2>
          <button className="btn btn-outline-danger btn-sm" onClick={handleClear}>
            <i className="fas fa-trash me-2"></i>Clear Cart
          </button>
        </div>

        <div className="row g-4">
          {/* Cart Items */}
          <div className="col-lg-8">
            {products.map(item => (
              <div key={item.product._id} className="cart-item">
                <div className="row align-items-center g-3">
                  <div className="col-3 col-md-2">
                    <img src={item.product.imageCover} alt={item.product.title} />
                  </div>
                  <div className="col-9 col-md-5">
                    <Link to={`/product/${item.product._id}`} className="text-decoration-none">
                      <h6 className="fw-600 text-dark mb-1" style={{ fontSize: "0.9rem" }}>
                        {item.product.title}
                      </h6>
                    </Link>
                    <small className="text-success fw-bold">{item.product.category?.name}</small>
                    <div className="mt-1">
                      <span className="fw-bold" style={{ color: "#0aad0a" }}>
                        {item.price} EGP
                      </span>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="qty-control">
                      <button
                        className="qty-btn"
                        onClick={() => handleUpdate(item.product._id, item.count - 1)}
                        disabled={updatingId === item.product._id || item.count <= 1}
                      >−</button>
                      <span className="qty-value">
                        {updatingId === item.product._id
                          ? <span className="spinner-border spinner-border-sm" style={{ color: "#0aad0a" }}></span>
                          : item.count}
                      </span>
                      <button
                        className="qty-btn"
                        onClick={() => handleUpdate(item.product._id, item.count + 1)}
                        disabled={updatingId === item.product._id}
                      >+</button>
                    </div>
                  </div>
                  <div className="col-6 col-md-2 text-end">
                    <div className="fw-bold mb-2">{item.price * item.count} EGP</div>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleRemove(item.product._id)}
                      disabled={updatingId === item.product._id}
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="order-summary">
              <h5 className="fw-bold mb-4">Order Summary</h5>

              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Items ({cartData.numOfCartItems})</span>
                <span>{totalCartPrice} EGP</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Delivery</span>
                <span className="text-success fw-bold">Free</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-4">
                <span className="fw-bold fs-5">Total</span>
                <span className="fw-bold fs-5" style={{ color: "#0aad0a" }}>{totalCartPrice} EGP</span>
              </div>

              <button
                className="btn btn-main w-100 py-3 fw-bold"
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout
                <i className="fas fa-arrow-right ms-2"></i>
              </button>

              <Link to="/products" className="btn btn-outline-secondary w-100 mt-3 py-2">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
