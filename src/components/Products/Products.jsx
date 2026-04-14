import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { WishListContext } from "../../context/WishListContext";


const BASE_URL = "https://ecommerce.routemisr.com";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingId, setLoadingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const { addToCart } = useContext(CartContext);
  const { addToWishList, removeFromWishList, wishList, getWishList } = useContext(WishListContext);

  async function getProducts() {
    try {
      const { data } = await axios.get(`${BASE_URL}/api/v1/products?limit=40`);
      setProducts(data.data);
      setFilteredProducts(data.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddToCart(id) {
    setLoadingId(id);
    await addToCart(id);
    setLoadingId(null);
  }

  async function handleWishList(productId) {
    if (wishList.includes(productId)) {
      await removeFromWishList(productId);
    } else {
      await addToWishList(productId);
    }
  }

  function handleSearch(e) {
    const val = e.target.value.toLowerCase();
    setSearchTerm(val);
    const filtered = products.filter(p => p.title.toLowerCase().includes(val));
    setFilteredProducts(filtered);
  }

  useEffect(() => {
    getProducts();
    getWishList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border" role="status"></div>
        <p style={{ color: "#0aad0a", fontWeight: 600 }}>Loading Products...</p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <h2 className="section-title mb-0">All Products</h2>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={handleSearch}
          />
          <i className="fas fa-search search-icon"></i>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <i className="fas fa-search"></i>
          <h3>No products found</h3>
          <p>Try a different search term</p>
        </div>
      ) : (
        <div className="row g-3">
          {filteredProducts.map(product => (
            <div key={product._id} className="col-6 col-md-4 col-lg-3">
              <div className="product-card h-100">
                <div className="product-img-wrapper">
                  <button
                    className={`wishlist-btn ${wishList.includes(product._id) ? "active" : ""}`}
                    onClick={() => handleWishList(product._id)}
                  >
                    <i className={wishList.includes(product._id) ? "fas fa-heart" : "far fa-heart"}></i>
                  </button>
                  <Link to={`/product/${product._id}`}>
                    <img src={product.imageCover} alt={product.title} />
                  </Link>
                </div>
                <div className="card-body d-flex flex-column">
                  <span className="category-tag">{product.category?.name}</span>
                  <Link to={`/product/${product._id}`} className="text-decoration-none">
                    <h6 className="card-title">{product.title}</h6>
                  </Link>
                  <div className="rating">
                    <i className="fas fa-star"></i>
                    <span>{product.ratingsAverage}</span>
                    <span className="ms-1">({product.ratingsQuantity})</span>
                  </div>
                  <div className="mt-auto">
                    <span className="price">{product.price} EGP</span>
                    <button
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(product._id)}
                      disabled={loadingId === product._id}
                    >
                      {loadingId === product._id ? (
                        <><span className="spinner-border spinner-border-sm me-2"></span>Adding...</>
                      ) : (
                        <><i className="fas fa-cart-plus"></i> Add to Cart</>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
