import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { WishListContext } from "../../context/WishListContext";


const BASE_URL = "https://ecommerce.routemisr.com";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingId, setLoadingId] = useState(null);

  const { addToCart } = useContext(CartContext);
  const { addToWishList, removeFromWishList, wishList, getWishList } = useContext(WishListContext);

  async function getProducts() {
    try {
      const { data } = await axios.get(`${BASE_URL}/api/v1/products?limit=8`);
      setFeaturedProducts(data.data);
    } catch (e) {
      console.error(e);
    }
  }

  async function getCategories() {
    try {
      const { data } = await axios.get(`${BASE_URL}/api/v1/categories`);
      setCategories(data.data);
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

  useEffect(() => {
    getProducts();
    getCategories();
    getWishList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border" role="status"></div>
        <p style={{ color: "#0aad0a", fontWeight: 600 }}>Loading...</p>
      </div>
    );
  }

  return (
    <>
      {/* Hero Slider */}
      <section className="hero-section mb-5">
        <div className="container-fluid px-0">
          <div className="row g-0">
            <div className="col-lg-9">
              <div id="mainCarousel" className="carousel slide hero-carousel" data-bs-ride="carousel">
                <div className="carousel-indicators">
                  <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="0" className="active"></button>
                  <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="1"></button>
                  <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="2"></button>
                </div>
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&q=80" alt="Slide 1" />
                  </div>
                  <div className="carousel-item">
                    <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&q=80" alt="Slide 2" />
                  </div>
                  <div className="carousel-item">
                    <img src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1200&q=80" alt="Slide 3" />
                  </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#mainCarousel" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#mainCarousel" data-bs-slide="next">
                  <span className="carousel-control-next-icon"></span>
                </button>
              </div>
            </div>
            <div className="col-lg-3 d-none d-lg-block">
              <div className="side-banner">
                <img src="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&q=80" alt="Banner 1" />
                <img src="https://images.unsplash.com/photo-1503602642458-232111445657?w=400&q=80" alt="Banner 2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Categories */}
        <section className="mb-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="section-title mb-0">Shop by Category</h2>
            <Link to="/categories" className="btn btn-outline-main btn-sm">View All</Link>
          </div>
          <div className="row g-3">
            {categories.slice(0, 6).map(cat => (
              <div key={cat._id} className="col-6 col-sm-4 col-md-2">
                <Link to={`/categories`} className="text-decoration-none">
                  <div className="category-card">
                    <img src={cat.image} alt={cat.name} />
                    <div className="card-body">
                      <h6 className="card-title">{cat.name}</h6>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="mb-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="section-title mb-0">Featured Products</h2>
            <Link to="/products" className="btn btn-outline-main btn-sm">View All</Link>
          </div>
          <div className="row g-3">
            {featuredProducts.map(product => (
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
        </section>
      </div>
    </>
  );
}
