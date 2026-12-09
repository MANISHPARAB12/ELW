
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "../Css/Login.css";
import { registerUser } from "../Services/AuthService";
import { getApiError } from "../Api/apiError";

export const Signup = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const data = await registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      navigate("/Login", {
        replace: true,
        state: {
          message: data.msg || "Registration successful. Please log in.",
        },
      });

    } catch (err) {
      setError(getApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">

      <form className="form" onSubmit={handleSubmit}>

        <div className="auth-heading">
          <h2>Create Account</h2>
          <p>Join ELW and start exploring our library.</p>
        </div>

        {/* Name */}
        <div className="input-group">

          <label htmlFor="signup-name">
            Full Name
          </label>

          <input
            id="signup-name"
            name="name"
            type="text"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            autoComplete="name"
            required
          />

        </div>

        {/* Email */}
        <div className="input-group">

          <label htmlFor="signup-email">
            Email Address
          </label>

          <input
            id="signup-email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />

        </div>

        {/* Password */}
        <div className="input-group">

          <label htmlFor="signup-password">
            Password
          </label>

          <div className="password-wrapper">

            <input
              id="signup-password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
              minLength={8}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
              aria-pressed={showPassword}
            >
              {showPassword ? (
                /* Eye off icon */
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 3l18 18" />
                  <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                  <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 9 7 9 7a15 15 0 0 1-3 3.7" />
                  <path d="M6.2 6.2C3.6 8 2 12 2 12s4 7 10 7a9 9 0 0 0 3-.5" />
                </svg>
              ) : (
                /* Eye icon */
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>

          </div>

          <span className="input-hint">
            Use at least 8 characters.
          </span>

        </div>

        {/* Error Message */}
        {error && (
          <div className="auth-message auth-error" role="alert">
            <span className="message-icon">!</span>
            <span>{error}</span>
          </div>
        )}

        {/* Signup Button */}
        <button
          className="btn"
          type="submit"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="auth-spinner"></span>
              Creating account...
            </>
          ) : (
            "Create Account"
          )}
        </button>

        {/* Login Link */}
        <div className="signup">

          <p>
            Already have an account?
            {" "}
            <Link to="/Login">
              Login
            </Link>
          </p>

        </div>

      </form>

    </div>
  );
};
