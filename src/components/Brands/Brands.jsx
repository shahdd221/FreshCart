import { useState, useEffect } from "react";
import axios from "axios";


const BASE_URL = "https://ecommerce.routemisr.com";

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  async function getBrands() {
    try {
      const { data } = await axios.get(`${BASE_URL}/api/v1/brands`);
      setBrands(data.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const filteredBrands = brands.filter(b =>
    b.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => { getBrands(); }, []);

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border"></div>
        <p style={{ color: "#0aad0a", fontWeight: 600 }}>Loading Brands...</p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="fw-bold mb-2" style={{ fontSize: "2rem" }}>Our Brands</h2>
        <p className="text-muted">Explore top brands available on FreshCart</p>
        <div className="search-bar mx-auto mt-3">
          <input
            type="text"
            placeholder="Search brands..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <i className="fas fa-search search-icon"></i>
        </div>
      </div>

      {filteredBrands.length === 0 ? (
        <div className="empty-state">
          <i className="fas fa-tag"></i>
          <h3>No brands found</h3>
        </div>
      ) : (
        <div className="row g-3">
          {filteredBrands.map(brand => (
            <div key={brand._id} className="col-6 col-sm-4 col-md-3 col-lg-2">
              <div
                className="brand-card"
                onClick={() => setSelectedBrand(brand)}
                data-bs-toggle="modal"
                data-bs-target="#brandModal"
              >
                <img src={brand.image} alt={brand.name} />
                <div className="brand-name">{brand.name}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Brand Modal */}
      <div className="modal fade" id="brandModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content rounded-4 overflow-hidden">
            {selectedBrand && (
              <>
                <div className="modal-header border-0 pb-0">
                  <h5 className="modal-title fw-bold">{selectedBrand.name}</h5>
                  <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body text-center py-4">
                  <img
                    src={selectedBrand.image}
                    alt={selectedBrand.name}
                    style={{ maxHeight: 200, maxWidth: "100%", objectFit: "contain" }}
                  />
                  <h4 className="fw-bold mt-3">{selectedBrand.name}</h4>
                  <p className="text-muted">Explore all products from {selectedBrand.name}</p>
                </div>
                <div className="modal-footer border-0 pt-0 justify-content-center">
                  <button
                    type="button"
                    className="btn btn-main px-5 py-2"
                    data-bs-dismiss="modal"
                  >
                    Close
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
