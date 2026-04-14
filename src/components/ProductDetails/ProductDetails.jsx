import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../../context/CartContext";
import { WishListContext } from "../../context/WishListContext";


const BASE_URL = "https://ecommerce.routemisr.com";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [selectedImg, setSelectedImg] = useState(0);

  const { addToCart } = useContext(CartContext);
  const { addToWishList, removeFromWishList, wishList } = useContext(WishListContext);

  async function getProduct() {
    try {
      const { data } = await axios.get(`${BASE_URL}/api/v1/products/${id}`);
      setProduct(data.data);
      getRelated(data.data.category._id);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  async function getRelated(categoryId) {
    try {
      const { data } = await axios.get(`${BASE_URL}/api/v1/products?category=${categoryId}&limit=4`);
      setRelatedProducts(data.data.filter(p => p._id !== id));
    } catch (e) {}
  }

  async function handleAddToCart() {
    setAddingToCart(true);
    await addToCart(id);
    setAddingToCart(false);
  }

  useEffect(() => {
    setLoading(true);
    setSelectedImg(0);
    getProduct();
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border" role="status"></div>
      </div>
    );
  }

  if (!product) return <div className="container py-5 text-center">Product not found</div>;

  return (
    <div className="product-details-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/home" className="text-success">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/products" className="text-success">Products</Link></li>
            <li className="breadcrumb-item active text-truncate" style={{ maxWidth: "200px" }}>{product.title}</li>
          </ol>
        </nav>

        <div className="row g-4">
          {/* Images */}
          <div className="col-lg-5">
            <div className="product-details-img-wrapper mb-3">
              <img
                src={product.images?.[selectedImg] || product.imageCover}
                alt={product.title}
                className="img-fluid"
              />
            </div>
            {product.images?.length > 1 && (
              <div className="d-flex gap-2 flex-wrap">
                {product.images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt=""
                    onClick={() => setSelectedImg(idx)}
                    style={{
                      width: 70, height: 70, objectFit: "contain",
                      border: `2px solid ${selectedImg === idx ? "#0aad0a" : "#ddd"}`,
                      borderRadius: 8, padding: 4, cursor: "pointer", background: "#f8f8f8"
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="col-lg-7">
            <div className="product-details-info">
              <span className="badge mb-2" style={{ background: "#e8f5e9", color: "#0aad0a", fontWeight: 600 }}>
                {product.category?.name}
              </span>
              <h2>{product.title}</h2>
              <p className="text-muted" style={{ fontSize: "0.95rem", lineHeight: "1.7" }}>
                {product.description}
              </p>

              <div className="d-flex align-items-center gap-3 my-3">
                <div className="rating d-flex align-items-center gap-1">
                  <i className="fas fa-star text-warning"></i>
                  <span className="fw-bold">{product.ratingsAverage}</span>
                  <span className="text-muted">({product.ratingsQuantity} reviews)</span>
                </div>
                <span className={`badge ${product.quantity > 0 ? "bg-success" : "bg-danger"}`}>
                  {product.quantity > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <div className="price-big">{product.price} EGP</div>

              <div className="d-flex gap-3 mt-3">
                <button
                  className="btn btn-main flex-fill py-3"
                  onClick={handleAddToCart}
                  disabled={addingToCart}
                >
                  {addingToCart ? (
                    <><span className="spinner-border spinner-border-sm me-2"></span>Adding...</>
                  ) : (
                    <><i className="fas fa-cart-plus me-2"></i>Add to Cart</>
                  )}
                </button>
                <button
                  className={`btn py-3 px-4 ${wishList.includes(product._id) ? "btn-danger" : "btn-outline-danger"}`}
                  onClick={() => wishList.includes(product._id) ? removeFromWishList(product._id) : addToWishList(product._id)}
                >
                  <i className={wishList.includes(product._id) ? "fas fa-heart" : "far fa-heart"}></i>
                </button>
              </div>

              <div className="mt-4 p-3 rounded-3 bg-light">
                <div className="d-flex gap-4 flex-wrap">
                  <div className="text-center">
                    <i className="fas fa-truck text-success fs-5 mb-1 d-block"></i>
                    <small className="fw-600">Free Delivery</small>
                  </div>
                  <div className="text-center">
                    <i className="fas fa-undo text-success fs-5 mb-1 d-block"></i>
                    <small className="fw-600">30-Day Returns</small>
                  </div>
                  <div className="text-center">
                    <i className="fas fa-shield-alt text-success fs-5 mb-1 d-block"></i>
                    <small className="fw-600">Secure Payment</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-5">
            <h3 className="section-title">Related Products</h3>
            <div className="row g-3">
              {relatedProducts.slice(0, 4).map(p => (
                <div key={p._id} className="col-6 col-md-3">
                  <div className="product-card h-100">
                    <div className="product-img-wrapper">
                      <Link to={`/product/${p._id}`}>
                        <img src={p.imageCover} alt={p.title} />
                      </Link>
                    </div>
                    <div className="card-body">
                      <h6 className="card-title">{p.title}</h6>
                      <span className="price">{p.price} EGP</span>
                      <button className="add-to-cart-btn mt-2" onClick={() => addToCart(p._id)}>
                        <i className="fas fa-cart-plus"></i> Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
