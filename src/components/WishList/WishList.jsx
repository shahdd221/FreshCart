import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { WishListContext } from "../../context/WishListContext";
import { CartContext } from "../../context/CartContext";


export default function WishList() {
  const [wishListData, setWishListData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingId, setAddingId] = useState(null);

  const { getWishList, removeFromWishList } = useContext(WishListContext);
  const { addToCart } = useContext(CartContext);

  async function fetchWishList() {
    const data = await getWishList();
    if (data) setWishListData(data.data);
    setLoading(false);
  }

  async function handleRemove(productId) {
    await removeFromWishList(productId);
    setWishListData(prev => prev.filter(p => p._id !== productId));
  }

  async function handleMoveToCart(productId) {
    setAddingId(productId);
    await addToCart(productId);
    setAddingId(null);
  }

  useEffect(() => { fetchWishList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
   }, []);

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border"></div>
        <p style={{ color: "#0aad0a", fontWeight: 600 }}>Loading Wishlist...</p>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        {/* Header */}
        <div className="wishlist-header mb-4">
          <i className="fas fa-heart d-block"></i>
          <h2 className="fw-bold mb-1">My Wishlist</h2>
          <p className="text-muted mb-0">{wishListData.length} item(s) saved</p>
        </div>

        {wishListData.length === 0 ? (
          <div className="empty-state">
            <i className="far fa-heart"></i>
            <h3>Your wishlist is empty</h3>
            <p>Save items you love to your wishlist and come back to them anytime.</p>
            <Link to="/products" className="btn btn-main">Explore Products</Link>
          </div>
        ) : (
          <div className="row g-3">
            {wishListData.map(product => (
              <div key={product._id} className="col-12 col-md-6 col-lg-4">
                <div className="bg-white rounded-3 p-3 shadow-sm h-100 d-flex gap-3">
                  <Link to={`/product/${product._id}`}>
                    <img
                      src={product.imageCover}
                      alt={product.title}
                      style={{
                        width: 90, height: 90, objectFit: "contain",
                        background: "#f8f8f8", borderRadius: 10, padding: 6, flexShrink: 0
                      }}
                    />
                  </Link>
                  <div className="flex-grow-1">
                    <span style={{ fontSize: "0.72rem", color: "#0aad0a", fontWeight: 600, textTransform: "uppercase" }}>
                      {product.category?.name}
                    </span>
                    <Link to={`/product/${product._id}`} className="text-decoration-none">
                      <h6 className="fw-bold text-dark mb-1" style={{ fontSize: "0.9rem", lineHeight: "1.4" }}>
                        {product.title.slice(0, 50)}{product.title.length > 50 ? "..." : ""}
                      </h6>
                    </Link>
                    <div className="mb-2 d-flex align-items-center gap-1">
                      <i className="fas fa-star text-warning" style={{ fontSize: "0.8rem" }}></i>
                      <small>{product.ratingsAverage}</small>
                    </div>
                    <span className="fw-bold" style={{ color: "#0aad0a" }}>{product.price} EGP</span>
                    <div className="d-flex gap-2 mt-2">
                      <button
                        className="btn btn-main btn-sm flex-grow-1"
                        onClick={() => handleMoveToCart(product._id)}
                        disabled={addingId === product._id}
                        style={{ fontSize: "0.8rem" }}
                      >
                        {addingId === product._id
                          ? <span className="spinner-border spinner-border-sm"></span>
                          : <><i className="fas fa-cart-plus me-1"></i>Add to Cart</>}
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleRemove(product._id)}
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
