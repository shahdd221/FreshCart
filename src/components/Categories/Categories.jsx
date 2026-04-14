import { useState, useEffect } from "react";
import axios from "axios";
import styles from "./Categories.module.css";

const BASE_URL = "https://ecommerce.routemisr.com";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingSub, setLoadingSub] = useState(false);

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

  async function getSubCategories(categoryId, categoryName) {
    setSelectedCategory(categoryName);
    setLoadingSub(true);
    try {
      const { data } = await axios.get(`${BASE_URL}/api/v1/categories/${categoryId}/subcategories`);
      setSubCategories(data.data);
    } catch (e) {
      setSubCategories([]);
    } finally {
      setLoadingSub(false);
    }
  }

  useEffect(() => { getCategories(); }, []);

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border"></div>
        <p style={{ color: "#0aad0a", fontWeight: 600 }}>Loading Categories...</p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="section-title mb-5">All Categories</h2>

      <div className="row g-4">
        {/* Categories List */}
        <div className="col-lg-4">
          <div className="bg-white rounded-3 shadow-sm overflow-hidden">
            <div className="p-3" style={{ background: "linear-gradient(135deg, #0aad0a, #088a08)" }}>
              <h5 className="text-white fw-bold mb-0">
                <i className="fas fa-th-large me-2"></i>Categories
              </h5>
            </div>
            <div className="list-group list-group-flush">
              {categories.map(cat => (
                <button
                  key={cat._id}
                  className={`list-group-item list-group-item-action d-flex align-items-center gap-3 py-3 ${selectedCategory === cat.name ? styles.activeCategory : ""}`}
                  onClick={() => getSubCategories(cat._id, cat.name)}
                  style={{
                    border: "none",
                    borderBottom: "1px solid #f0f0f0",
                    background: selectedCategory === cat.name ? "#f0fff0" : "transparent",
                    color: selectedCategory === cat.name ? "#0aad0a" : "#444",
                    fontWeight: selectedCategory === cat.name ? 700 : 400,
                    transition: "all 0.2s"
                  }}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    style={{ width: 45, height: 45, objectFit: "cover", borderRadius: 8 }}
                  />
                  <span>{cat.name}</span>
                  <i className="fas fa-chevron-right ms-auto" style={{ fontSize: "0.75rem", opacity: 0.5 }}></i>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sub-categories */}
        <div className="col-lg-8">
          {!selectedCategory ? (
            <div className="d-flex flex-column align-items-center justify-content-center h-100 py-5">
              <div style={{ fontSize: "5rem", opacity: 0.15 }}>
                <i className="fas fa-hand-pointer"></i>
              </div>
              <h4 className="text-muted mt-3">Select a category</h4>
              <p className="text-muted">Click on a category to see its subcategories</p>
            </div>
          ) : (
            <>
              <h4 className="fw-bold mb-4">
                <i className="fas fa-tags text-success me-2"></i>
                Subcategories of{" "}
                <span style={{ color: "#0aad0a" }}>{selectedCategory}</span>
              </h4>
              {loadingSub ? (
                <div className="d-flex justify-content-center py-5">
                  <div className="spinner-border" style={{ color: "#0aad0a" }}></div>
                </div>
              ) : subCategories.length === 0 ? (
                <div className="empty-state py-5">
                  <i className="fas fa-inbox"></i>
                  <h5 className="text-muted mt-3">No subcategories found</h5>
                </div>
              ) : (
                <div className="row g-3">
                  {subCategories.map(sub => (
                    <div key={sub._id} className="col-6 col-sm-4">
                      <div
                        className="p-3 text-center rounded-3 shadow-sm"
                        style={{
                          background: "white",
                          border: "2px solid #e8f5e9",
                          cursor: "pointer",
                          transition: "all 0.2s"
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.borderColor = "#0aad0a";
                          e.currentTarget.style.transform = "translateY(-3px)";
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.borderColor = "#e8f5e9";
                          e.currentTarget.style.transform = "translateY(0)";
                        }}
                      >
                        <div
                          className="mb-2 mx-auto d-flex align-items-center justify-content-center rounded-circle"
                          style={{ width: 48, height: 48, background: "#e8f5e9" }}
                        >
                          <i className="fas fa-tag" style={{ color: "#0aad0a" }}></i>
                        </div>
                        <span className="fw-600 d-block" style={{ fontSize: "0.9rem" }}>{sub.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
