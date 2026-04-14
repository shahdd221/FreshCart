import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";


const BASE_URL = "https://ecommerce.routemisr.com";

export default function Register() {
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .max(20, "Name must be at most 20 characters")
      .required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    password: Yup.string()
      .matches(/^[A-Z][a-z0-9]{5,10}$/, "Password must start with uppercase and be 6-11 chars")
      .required("Password is required"),
    rePassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Please confirm your password"),
    phone: Yup.string()
      .matches(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number")
      .required("Phone is required"),
  });

  const formik = useFormik({
    initialValues: { name: "", email: "", password: "", rePassword: "", phone: "" },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setApiError("");
      try {
        const { data } = await axios.post(`${BASE_URL}/api/v1/auth/signup`, values);
        if (data.message === "success") {
          navigate("/login");
        }
      } catch (err) {
        setApiError(err.response?.data?.message || "Registration failed. Please try again.");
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
              <i className="fas fa-user-plus" style={{ fontSize: "2.5rem", color: "#0aad0a" }}></i>
            </div>
            <h2>Create Account</h2>
            <p className="subtitle">Join FreshCart and start shopping!</p>
          </div>

          {apiError && (
            <div className="alert alert-danger d-flex align-items-center gap-2 rounded-3">
              <i className="fas fa-exclamation-circle"></i>
              {apiError}
            </div>
          )}

          <form onSubmit={formik.handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className={`form-control ${formik.touched.name && formik.errors.name ? "is-invalid" : ""}`}
                placeholder="Enter your full name"
                {...formik.getFieldProps("name")}
              />
              {formik.touched.name && formik.errors.name && (
                <div className="invalid-feedback">{formik.errors.name}</div>
              )}
            </div>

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

            <div className="mb-3">
              <label className="form-label">Phone Number</label>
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

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className={`form-control ${formik.touched.password && formik.errors.password ? "is-invalid" : ""}`}
                placeholder="Create a password"
                {...formik.getFieldProps("password")}
              />
              {formik.touched.password && formik.errors.password && (
                <div className="invalid-feedback">{formik.errors.password}</div>
              )}
            </div>

            <div className="mb-4">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className={`form-control ${formik.touched.rePassword && formik.errors.rePassword ? "is-invalid" : ""}`}
                placeholder="Confirm your password"
                {...formik.getFieldProps("rePassword")}
              />
              {formik.touched.rePassword && formik.errors.rePassword && (
                <div className="invalid-feedback">{formik.errors.rePassword}</div>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-main w-100 py-3 fw-bold"
              disabled={loading}
            >
              {loading ? (
                <><span className="spinner-border spinner-border-sm me-2"></span>Creating account...</>
              ) : (
                <>Create Account <i className="fas fa-arrow-right ms-2"></i></>
              )}
            </button>
          </form>

          <p className="text-center mt-4 mb-0" style={{ fontSize: "0.9rem", color: "#666" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#0aad0a", fontWeight: 600 }}>
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
