
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import "../Css/Login.css";
import { loginUser } from "../Services/AuthService";
import { getApiError } from "../Api/apiError";

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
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
    setLoading(true);

    try {
      const data = await loginUser({
        email: form.email.trim(),
        password: form.password,
      });

      if (!data?.token) {
        setError(
          "Login response did not contain an authentication token."
        );
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      window.dispatchEvent(new Event("authChanged"));

      const destination = location.state?.from || "/Home";

      navigate(destination, { replace: true });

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
          <h2>Welcome Back!</h2>
          <p>Please login to access your account.</p>
        </div>

        {/* Success / Information Message */}
        {location.state?.message && (
          <div className="auth-message auth-info" role="status">
            <span className="message-icon">✓</span>
            <span>{location.state.message}</span>
          </div>
        )}

        {/* Email */}
        <div className="input-group">

          <label htmlFor="login-email">
            Email Address
          </label>

          <input
            id="login-email"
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

          <label htmlFor="login-password">
            Password
          </label>

          <div className="password-wrapper">

            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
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

        </div>

        {/* Error Message */}
        {error && (
          <div className="auth-message auth-error" role="alert">
            <span className="message-icon">!</span>
            <span>{error}</span>
          </div>
        )}

        {/* Login Button */}
        <button
          className="btn"
          type="submit"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="auth-spinner"></span>
              Logging in...
            </>
          ) : (
            "Login"
          )}
        </button>

        {/* Signup Link */}
        <div className="signup">

          <p>
            Don't have an account?
            {" "}
            <Link to="/Signup">
              Sign Up
            </Link>
          </p>

        </div>

      </form>

    </div>
  );
};
