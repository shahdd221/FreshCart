import { useContext, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";


const BASE_URL = "https://ecommerce.routemisr.com";

export default function Login() {
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);
  const { setUserToken } = useContext(UserContext);
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setApiError("");
      try {
        const { data } = await axios.post(`${BASE_URL}/api/v1/auth/signin`, values);
        if (data.message === "success") {
          localStorage.setItem("userToken", data.token);
          setUserToken(data.token);
          navigate("/home");
        }
      } catch (err) {
        setApiError(err.response?.data?.message || "Login failed. Please try again.");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-card">
          <div className="text-center mb-4">
            <div className="mb-3">
              <i className="fas fa-shopping-cart" style={{ fontSize: "2.5rem", color: "#0aad0a" }}></i>
            </div>
            <h2>Welcome Back!</h2>
            <p className="subtitle">Sign in to your FreshCart account</p>
          </div>

          {apiError && (
            <div className="alert alert-danger d-flex align-items-center gap-2 rounded-3">
              <i className="fas fa-exclamation-circle"></i>
              {apiError}
            </div>
          )}

          <form onSubmit={formik.handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className={`form-control ${formik.touched.email && formik.errors.email ? "is-invalid" : ""}`}
                placeholder="Enter your email"
                {...formik.getFieldProps("email")}
              />
              {formik.touched.email && formik.errors.email && (
                <div className="invalid-feedback">{formik.errors.email}</div>
              )}
            </div>

            <div className="mb-4">
              <label className="form-label">Password</label>
              <input
                type="password"
                className={`form-control ${formik.touched.password && formik.errors.password ? "is-invalid" : ""}`}
                placeholder="Enter your password"
                {...formik.getFieldProps("password")}
              />
              {formik.touched.password && formik.errors.password && (
                <div className="invalid-feedback">{formik.errors.password}</div>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-main w-100 py-3 fw-bold"
              disabled={loading}
            >
              {loading ? (
                <><span className="spinner-border spinner-border-sm me-2"></span>Signing in...</>
              ) : (
                <>Sign In <i className="fas fa-arrow-right ms-2"></i></>
              )}
            </button>
          </form>

          <p className="text-center mt-4 mb-0" style={{ fontSize: "0.9rem", color: "#666" }}>
            Don't have an account?{" "}
            <Link to="/register" style={{ color: "#0aad0a", fontWeight: 600 }}>
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
