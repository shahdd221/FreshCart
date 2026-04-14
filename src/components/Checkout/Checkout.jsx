import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { CartContext } from "../../context/CartContext";
import { UserContext } from "../../context/UserContext";
import styles from "./Checkout.module.css";

const BASE_URL = "https://ecommerce.routemisr.com";

export default function Checkout() {
  const { cartId, clearCart } = useContext(CartContext);
  const { userToken } = useContext(UserContext);
  const [paymentType, setPaymentType] = useState("cash");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    details: Yup.string().required("Address details are required"),
    phone: Yup.string()
      .matches(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number")
      .required("Phone is required"),
    city: Yup.string().required("City is required"),
  });

  const formik = useFormik({
    initialValues: { details: "", phone: "", city: "" },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        if (paymentType === "cash") {
          const { data } = await axios.post(
            `${BASE_URL}/api/v1/orders/${cartId}`,
            { shippingAddress: values },
            { headers: { token: userToken } }
          );
          if (data.status === "success") {
            await clearCart();
            navigate("/allorders");
          }
        } else {
          const { data } = await axios.post(
            `${BASE_URL}/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,
            { shippingAddress: values },
            { headers: { token: userToken } }
          );
          if (data.status === "success") {
            window.location.href = data.session.url;
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="checkout-page">
      <div className="container">
        <h2 className="section-title mb-4">Checkout</h2>

        <div className="row g-4">
          <div className="col-lg-8">
            <div className="checkout-form">
              <h5 className="fw-bold mb-4">
                <i className="fas fa-map-marker-alt text-success me-2"></i>
                Shipping Address
              </h5>

              <form onSubmit={formik.handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Address Details *</label>
                  <input
                    type="text"
                    className={`form-control ${formik.touched.details && formik.errors.details ? "is-invalid" : ""}`}
                    placeholder="Enter your full address"
                    {...formik.getFieldProps("details")}
                  />
                  {formik.touched.details && formik.errors.details && (
                    <div className="invalid-feedback">{formik.errors.details}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    className={`form-control ${formik.touched.phone && formik.errors.phone ? "is-invalid" : ""}`}
                    placeholder="01xxxxxxxxx"
                    {...formik.getFieldProps("phone")}
                  />
                  {formik.touched.phone && formik.errors.phone && (
                    <div className="invalid-feedback">{formik.errors.phone}</div>
                  )}
                </div>

                <div className="mb-4">
                  <label className="form-label">City *</label>
                  <input
                    type="text"
                    className={`form-control ${formik.touched.city && formik.errors.city ? "is-invalid" : ""}`}
                    placeholder="Enter your city"
                    {...formik.getFieldProps("city")}
                  />
                  {formik.touched.city && formik.errors.city && (
                    <div className="invalid-feedback">{formik.errors.city}</div>
                  )}
                </div>

                {/* Payment Method */}
                <h5 className="fw-bold mb-3">
                  <i className="fas fa-credit-card text-success me-2"></i>
                  Payment Method
                </h5>

                <div className="row g-3 mb-4">
                  <div className="col-6">
                    <div
                      className={`p-3 rounded-3 border-2 text-center cursor-pointer ${styles.paymentOption} ${paymentType === "cash" ? styles.active : ""}`}
                      onClick={() => setPaymentType("cash")}
                      style={{
                        border: `2px solid ${paymentType === "cash" ? "#0aad0a" : "#dee2e6"}`,
                        cursor: "pointer",
                        transition: "all 0.2s",
                        background: paymentType === "cash" ? "#f0fff0" : "white"
                      }}
                    >
                      <i className="fas fa-money-bill-wave text-success fs-3 mb-2 d-block"></i>
                      <span className="fw-600 d-block">Cash on Delivery</span>
                      <small className="text-muted">Pay when delivered</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div
                      className={`p-3 rounded-3 border-2 text-center`}
                      onClick={() => setPaymentType("online")}
                      style={{
                        border: `2px solid ${paymentType === "online" ? "#0aad0a" : "#dee2e6"}`,
                        cursor: "pointer",
                        transition: "all 0.2s",
                        background: paymentType === "online" ? "#f0fff0" : "white"
                      }}
                    >
                      <i className="fas fa-credit-card text-success fs-3 mb-2 d-block"></i>
                      <span className="fw-600 d-block">Online Payment</span>
                      <small className="text-muted">Pay with card</small>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-main w-100 py-3 fw-bold fs-5"
                  disabled={loading}
                >
                  {loading ? (
                    <><span className="spinner-border spinner-border-sm me-2"></span>Processing...</>
                  ) : (
                    <><i className="fas fa-check-circle me-2"></i>
                      {paymentType === "cash" ? "Place Order" : "Pay Online"}</>
                  )}
                </button>
              </form>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="order-summary">
              <h5 className="fw-bold mb-3">Order Notes</h5>
              <div className="d-flex align-items-start gap-3 mb-3">
                <i className="fas fa-truck text-success mt-1"></i>
                <div>
                  <strong className="d-block" style={{ fontSize: "0.9rem" }}>Free Delivery</strong>
                  <small className="text-muted">On all orders above 500 EGP</small>
                </div>
              </div>
              <div className="d-flex align-items-start gap-3 mb-3">
                <i className="fas fa-undo text-success mt-1"></i>
                <div>
                  <strong className="d-block" style={{ fontSize: "0.9rem" }}>Easy Returns</strong>
                  <small className="text-muted">30-day return policy</small>
                </div>
              </div>
              <div className="d-flex align-items-start gap-3">
                <i className="fas fa-shield-alt text-success mt-1"></i>
                <div>
                  <strong className="d-block" style={{ fontSize: "0.9rem" }}>Secure Payment</strong>
                  <small className="text-muted">100% secure transactions</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
