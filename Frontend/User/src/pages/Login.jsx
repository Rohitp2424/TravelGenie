import "../styles/Login.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/UserService";

import {
  FaPlane,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaFacebook,
  FaArrowLeft,
  FaMapMarkerAlt,
  FaGlobe,
  FaSpinner,
  FaCheckCircle,
  FaUser,
  FaShieldAlt
} from "react-icons/fa";

import { FcGoogle } from "react-icons/fc";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    // Clear error for this field when user types
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ""
      });
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched({
      ...touched,
      [name]: true
    });
    validateField(name);
  };

  const validateField = (name) => {
    let error = "";

    switch (name) {
      case "email":
        if (!formData.email.trim()) {
          error = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          error = "Please enter a valid email address";
        }
        break;

      case "password":
        if (!formData.password) {
          error = "Password is required";
        } else if (formData.password.length < 8) {
          error = "Password must be at least 8 characters";
        }
        break;

      default:
        break;
    }

    if (error) {
      setErrors({
        ...errors,
        [name]: error
      });
    } else {
      setErrors({
        ...errors,
        [name]: ""
      });
    }
  };

  const validateForm = () => {
    const fields = ["email", "password"];
    let isValid = true;

    fields.forEach(field => {
      validateField(field);
      if (errors[field]) {
        isValid = false;
      }
    });

    return isValid;
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    // Validate all fields
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      setErrors({});

      const response = await loginUser(
        formData.email,
        formData.password
      );

      console.log("Complete Axios Response:", response);
      console.log("Login Response:", response.data);

      console.log("Access Token:", response.data.accessToken);
      console.log("Token Type:", response.data.tokenType);
      console.log("Expires In:", response.data.expiresIn);

      // Store JWT
      localStorage.setItem("token", response.data.accessToken);
      localStorage.setItem("tokenType", response.data.tokenType);
      localStorage.setItem("email", formData.email);
      
      if (rememberMe) {
        localStorage.setItem("rememberMe", "true");
      }

      // Navigate to dashboard
      navigate("/dashboard");

    } catch (error) {
      console.error("Login Error:", error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Backend Response:", error.response.data);

        if (error.response.data?.errors?.length > 0) {
          setErrors({
            ...errors,
            form: error.response.data.errors[0].errorMessage
          });
        } else if (typeof error.response.data === "string") {
          setErrors({
            ...errors,
            form: error.response.data
          });
        } else {
          setErrors({
            ...errors,
            form: "Invalid email or password"
          });
        }
      } else {
        setErrors({
          ...errors,
          form: "Unable to connect to server. Please check your internet connection."
        });
      }
    } finally {
      setLoading(false);
    }
  };

  // Demo credentials for quick login (optional)
  const fillDemoCredentials = () => {
    setFormData({
      email: "demo@tripvibe.com",
      password: "Demo@1234"
    });
  };

  return (
    <div className="login-page">
      <div className="login-background">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
        <div className="bg-circle circle-3"></div>
        <div className="bg-circle circle-4"></div>
        <div className="bg-circle circle-5"></div>
      </div>

      <div className="login-container">
        {/* Left Side - Branding */}
        <div className="login-brand">
          <div className="brand-content">
            <div className="brand-logo">
              <FaPlane className="brand-icon" />
              <span>TripVibe</span>
            </div>
            <h1>Welcome Back!</h1>
            <p>Sign in to continue your journey and explore the world</p>
            <div className="brand-features">
              <div className="feature-item">
                <FaGlobe className="feature-icon" />
                <div>
                  <strong>Global Community</strong>
                  <p>Connect with travelers worldwide</p>
                </div>
              </div>
              <div className="feature-item">
                <FaMapMarkerAlt className="feature-icon" />
                <div>
                  <strong>Smart Planning</strong>
                  <p>AI-powered trip recommendations</p>
                </div>
              </div>
            </div>
            <div className="brand-stats">
              <div className="stat-item">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Active Users</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Trips Planned</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">4.9★</span>
                <span className="stat-label">User Rating</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-card">
          <div className="login-header">
            <button 
              className="back-to-home"
              onClick={() => navigate("/")}
            >
              <FaArrowLeft /> Back to Home
            </button>
            <h1>Sign In</h1>
            <p className="login-subtitle">
              Enter your credentials to access your account
            </p>
          </div>

          {/* Toggle: User / Admin */}
          <div className="login-toggle">
            <button
              type="button"
              className={!isAdmin ? "active" : ""}
              onClick={() => setIsAdmin(false)}
            >
              <FaUser /> User
            </button>
            <button
              type="button"
              className={isAdmin ? "active" : ""}
              onClick={() => setIsAdmin(true)}
            >
              <FaShieldAlt /> Admin
            </button>
          </div>

          {/* Form Error */}
          {errors.form && (
            <div className="form-error">
              <span>⚠️</span>
              {errors.form}
            </div>
          )}

          <form className="login-form" onSubmit={handleLogin}>
            {/* Email */}
            <div className="form-group">
              <label>
                <FaEnvelope className="label-icon" />
                Email Address <span className="required">*</span>
              </label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.email && touched.email ? "error" : ""}
                required
              />
              {errors.email && touched.email && (
                <span className="error-message">{errors.email}</span>
              )}
            </div>

            {/* Password */}
            <div className="form-group">
              <label>
                <FaLock className="label-icon" />
                Password <span className="required">*</span>
              </label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.password && touched.password ? "error" : ""}
                  required
                />
                <button
                  type="button"
                  className="eye-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex="-1"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && touched.password && (
                <span className="error-message">{errors.password}</span>
              )}
            </div>

            {/* Options */}
            <div className="login-options">
              <label className="remember-me">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className="custom-checkbox">
                  <FaCheckCircle />
                </span>
                Remember Me
              </label>
              <a href="/forgot-password" className="forgot-password">
                Forgot Password?
              </a>
            </div>

            {/* Demo Credentials (Optional) */}
            <button
              type="button"
              className="demo-btn"
              onClick={fillDemoCredentials}
            >
              Use Demo Credentials
            </button>

            {/* Submit Button */}
            <button
              type="submit"
              className="login-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <FaSpinner className="spinner" />
                  Signing In...
                </>
              ) : (
                "Sign In →"
              )}
            </button>
          </form>

          {/* Social Login */}
          <div className="social-section">
            <div className="divider">
              <span>or continue with</span>
            </div>
            <div className="social-buttons">
              <button className="social-btn google-btn">
                <FcGoogle /> Google
              </button>
              <button className="social-btn facebook-btn">
                <FaFacebook /> Facebook
              </button>
            </div>
          </div>

          {/* Register Link */}
          <p className="register-text">
            Don't have an account? <Link to="/register">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}