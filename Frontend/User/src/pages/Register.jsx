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
  FaFacebook
} from "react-icons/fa";

import { FcGoogle } from "react-icons/fc";

export default function Register() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleRegister = async (e) => {

  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {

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

    alert(response.data);

    navigate("/login");

  } catch (error) {

    console.error("Registration Error:", error);

    if (error.response) {

      console.log("Status:", error.response.status);
      console.log("Backend Response:", error.response.data);

      if (error.response.data?.errors?.length > 0) {

        alert(error.response.data.errors[0].errorMessage);

      } else if (typeof error.response.data === "string") {

        alert(error.response.data);

      } else {

        alert("Registration Failed");
      }

    } else {

      alert("Unable to connect to server.");

    }

  }

};

  return (

    <div className="register-page">

      <div className="register-card">

        <div className="register-logo">
          <FaPlane />
        </div>

        <h1>Create Your Account</h1>

        <p className="register-subtitle">
          Join TripVibe and start exploring the world
        </p>

        <form onSubmit={handleRegister}>

          <label>First Name</label>

          <div className="input-box">

            <FaUser className="input-icon" />

            <input
              type="text"
              name="firstName"
              placeholder="Enter your first name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />

          </div>

          <label>Last Name</label>

          <div className="input-box">

            <FaUser className="input-icon" />

            <input
              type="text"
              name="lastName"
              placeholder="Enter your last name"
              value={formData.lastName}
              onChange={handleChange}
              required
            />

          </div>

          <label>Email Address</label>

          <div className="input-box">

            <FaEnvelope className="input-icon" />

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

          </div>

          <label>Phone Number</label>

          <div className="input-box">

            <FaPhone className="input-icon" />

            <input
              type="text"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

          </div>

          <label>Password</label>

          <div className="input-box">

            <FaLock className="input-icon" />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <span
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>

          </div>

          <label>Confirm Password</label>

          <div className="input-box">

            <FaLock className="input-icon" />

            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

            <span
              className="eye-icon"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </span>

          </div>

          <div className="terms">

            <input
              type="checkbox"
              name="termsAccepted"
              checked={formData.termsAccepted}
              onChange={handleChange}
              required
            />

            <span>
              I agree to the
              <a href="/"> Terms & Conditions </a>
              and
              <a href="/"> Privacy Policy</a>
            </span>

          </div>

          <button
            type="submit"
            className="register-btn"
          >
            Register →
          </button>

        </form>

        <p className="social-title">
          or sign up with
        </p>

        <div className="social-buttons">

          <button className="social-btn">
            <FcGoogle />
            Google
          </button>

          <button className="social-btn">
            <FaFacebook />
            Facebook
          </button>

        </div>

        <p className="login-text">

          Already have an account?{" "}

          <Link to="/login">
            Login here
          </Link>

        </p>

      </div>

    </div>

  );
}