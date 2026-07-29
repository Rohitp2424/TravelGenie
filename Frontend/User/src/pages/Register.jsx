import "../styles/Register.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/UserService";

import {
  FaPlane,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaFacebook,
  FaGoogle,
  FaCheckCircle,
  FaSpinner,
  FaArrowLeft,
  FaMapMarkerAlt,
  FaGlobe
} from "react-icons/fa";

import { FcGoogle } from "react-icons/fc";

export default function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });

    // Clear error for this field when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ""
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
      case "firstName":
        if (!formData.firstName.trim()) {
          error = "First name is required";
        } else if (formData.firstName.trim().length < 2) {
          error = "First name must be at least 2 characters";
        }
        break;

      case "lastName":
        if (!formData.lastName.trim()) {
          error = "Last name is required";
        } else if (formData.lastName.trim().length < 2) {
          error = "Last name must be at least 2 characters";
        }
        break;

      case "email":
        if (!formData.email.trim()) {
          error = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          error = "Please enter a valid email address";
        }
        break;

      case "phone":
        if (!formData.phone.trim()) {
          error = "Phone number is required";
        } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ''))) {
          error = "Please enter a valid 10-digit phone number";
        }
        break;

      case "password":
        if (!formData.password) {
          error = "Password is required";
        } else if (formData.password.length < 8) {
          error = "Password must be at least 8 characters";
        } else if (!/(?=.*[a-z])/.test(formData.password)) {
          error = "Password must contain at least one lowercase letter";
        } else if (!/(?=.*[A-Z])/.test(formData.password)) {
          error = "Password must contain at least one uppercase letter";
        } else if (!/(?=.*\d)/.test(formData.password)) {
          error = "Password must contain at least one number";
        }
        break;

      case "confirmPassword":
        if (!formData.confirmPassword) {
          error = "Please confirm your password";
        } else if (formData.confirmPassword !== formData.password) {
          error = "Passwords do not match";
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
    const fields = ["firstName", "lastName", "email", "phone", "password", "confirmPassword"];
    let isValid = true;

    fields.forEach(field => {
      validateField(field);
      if (errors[field]) {
        isValid = false;
      }
    });

    if (!formData.termsAccepted) {
      setErrors({
        ...errors,
        termsAccepted: "You must accept the terms and conditions"
      });
      isValid = false;
    }

    return isValid;
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    // Validate all fields
    if (!validateForm()) {
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrors({
        ...errors,
        confirmPassword: "Passwords do not match"
      });
      return;
    }

    try {
      setLoading(true);
      setErrors({});

      const response = await registerUser({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        termsAccepted: formData.termsAccepted
      });

      console.log("Complete Axios Response:", response);
      console.log("Backend Response:", response.data);

      setSuccess(true);

      // Redirect after 2 seconds
      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (error) {
      console.error("Registration Error:", error);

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
            form: "Registration failed. Please try again."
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

  // Password strength indicator
  const getPasswordStrength = () => {
    const pass = formData.password;
    if (!pass) return { strength: 0, label: "", color: "" };

    let score = 0;
    if (pass.length >= 8) score++;
    if (pass.length >= 12) score++;
    if (/[a-z]/.test(pass)) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/\d/.test(pass)) score++;
    if (/[^a-zA-Z0-9]/.test(pass)) score++;

    const strengths = [
      { label: "Very Weak", color: "#ff4757" },
      { label: "Weak", color: "#ff6b81" },
      { label: "Fair", color: "#ffa502" },
      { label: "Good", color: "#2ed573" },
      { label: "Strong", color: "#1e90ff" },
      { label: "Very Strong", color: "#2ed573" }
    ];

    const index = Math.min(Math.floor(score / 2), 5);
    return {
      strength: score,
      label: strengths[index].label,
      color: strengths[index].color,
      width: (score / 6) * 100
    };
  };

  const passwordStrength = getPasswordStrength();

  // Success screen
  if (success) {
    return (
      <div className="register-page">
        <div className="register-card success-card">
          <div className="success-icon">
            <FaCheckCircle />
          </div>
          <h1>Account Created! 🎉</h1>
          <p className="success-message">
            Your account has been successfully created.
          </p>
          <p className="success-submessage">
            Redirecting you to login...
          </p>
          <div className="loading-bar">
            <div className="loading-bar-fill"></div>
          </div>
          <button 
            className="login-redirect-btn"
            onClick={() => navigate("/login")}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="register-page">
      <div className="register-background">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
        <div className="bg-circle circle-3"></div>
        <div className="bg-circle circle-4"></div>
        <div className="bg-circle circle-5"></div>
      </div>

      <div className="register-container">
        {/* Left Side - Branding */}
        <div className="register-brand">
          <div className="brand-content">
            <div className="brand-logo">
              <FaPlane className="brand-icon" />
              <span>TripVibe</span>
            </div>
            <h1>Start Your Journey</h1>
            <p>Join thousands of travelers exploring the world with TripVibe</p>
            <div className="brand-features">
              <div className="feature-item">
                <FaGlobe className="feature-icon" />
                <div>
                  <strong>Global Reach</strong>
                  <p>Access to destinations worldwide</p>
                </div>
              </div>
              <div className="feature-item">
                <FaMapMarkerAlt className="feature-icon" />
                <div>
                  <strong>Smart Planning</strong>
                  <p>AI-powered travel recommendations</p>
                </div>
              </div>
            </div>
            <div className="brand-testimonial">
              <div className="testimonial-avatars">
                <img src="https://i.pravatar.cc/40?img=1" alt="User" />
                <img src="https://i.pravatar.cc/40?img=2" alt="User" />
                <img src="https://i.pravatar.cc/40?img=3" alt="User" />
                <img src="https://i.pravatar.cc/40?img=4" alt="User" />
                <span className="more-users">+2k</span>
              </div>
              <p>Join 2000+ happy travelers</p>
            </div>
          </div>
        </div>

        {/* Right Side - Registration Form */}
        <div className="register-card">
          <div className="register-header">
            <button 
              className="back-to-login"
              onClick={() => navigate("/login")}
            >
              <FaArrowLeft /> Back to Login
            </button>
            <h1>Create Account</h1>
            <p className="register-subtitle">
              Fill in your details to get started
            </p>
          </div>

          {/* Form Error */}
          {errors.form && (
            <div className="form-error">
              <span>⚠️</span>
              {errors.form}
            </div>
          )}

          <form onSubmit={handleRegister} className="register-form">
            {/* Name Fields Row */}
            <div className="form-row">
              <div className="form-group">
                <label>
                  <FaUser className="label-icon" />
                  First Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.firstName && touched.firstName ? "error" : ""}
                  required
                />
                {errors.firstName && touched.firstName && (
                  <span className="error-message">{errors.firstName}</span>
                )}
              </div>

              <div className="form-group">
                <label>
                  <FaUser className="label-icon" />
                  Last Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.lastName && touched.lastName ? "error" : ""}
                  required
                />
                {errors.lastName && touched.lastName && (
                  <span className="error-message">{errors.lastName}</span>
                )}
              </div>
            </div>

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

            {/* Phone */}
            <div className="form-group">
              <label>
                <FaPhone className="label-icon" />
                Phone Number <span className="required">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="9876543210"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.phone && touched.phone ? "error" : ""}
                required
              />
              {errors.phone && touched.phone && (
                <span className="error-message">{errors.phone}</span>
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
                  placeholder="Create a strong password"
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

              {/* Password Strength */}
              {formData.password && (
                <div className="password-strength">
                  <div className="strength-bar">
                    <div 
                      className="strength-fill"
                      style={{ 
                        width: `${passwordStrength.width}%`,
                        background: passwordStrength.color
                      }}
                    />
                  </div>
                  <span className="strength-label" style={{ color: passwordStrength.color }}>
                    {passwordStrength.label}
                  </span>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label>
                <FaLock className="label-icon" />
                Confirm Password <span className="required">*</span>
              </label>
              <div className="password-wrapper">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.confirmPassword && touched.confirmPassword ? "error" : ""}
                  required
                />
                <button
                  type="button"
                  className="eye-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  tabIndex="-1"
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.confirmPassword && touched.confirmPassword && (
                <span className="error-message">{errors.confirmPassword}</span>
              )}
            </div>

            {/* Terms */}
            <div className="terms-group">
              <label className="terms-label">
                <input
                  type="checkbox"
                  name="termsAccepted"
                  checked={formData.termsAccepted}
                  onChange={handleChange}
                />
                <span className="custom-checkbox">
                  <FaCheckCircle />
                </span>
                <span className="terms-text">
                  I agree to the <a href="/terms">Terms of Service</a> and{" "}
                  <a href="/privacy">Privacy Policy</a>
                </span>
              </label>
              {errors.termsAccepted && (
                <span className="error-message">{errors.termsAccepted}</span>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="register-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <FaSpinner className="spinner" />
                  Creating Account...
                </>
              ) : (
                "Create Account →"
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

          {/* Login Link */}
          <p className="login-text">
            Already have an account? <Link to="/login">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}