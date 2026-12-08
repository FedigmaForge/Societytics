
import { useState } from "react";
import { registerUser } from "../services/auth";
import "./SignUp.css";

function SignUp({ onBack, onRegistered }) {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    // Full name validation
    if (!fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    } else if (fullName.trim().length < 3) {
      newErrors.fullName = "Name must contain at least 3 characters.";
    }

    // Mobile number validation
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      newErrors.mobile = "Please enter a valid 10-digit mobile number.";
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!emailPattern.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Password validation
    if (!password) {
      newErrors.password = "Please create a password.";
    } else if (
      password.length < 8 ||
      !/[a-zA-Z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      newErrors.password =
        "Password must contain 8 characters, one letter and one number.";
    }

    // Confirm password validation
    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      await registerUser({ fullName, mobile, email, password });
    } catch (error) {
      setErrors({ form: error.message });
      return;
    }
    alert("Account created. Please sign in with your email and password.");
    onRegistered();
  };
  return (
    <div className="signup-page-container">

      {/* LEFT SECTION */}
      <section className="signup-left-section">

        <div className="signup-brand">
          <div className="signup-logo">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5 9.5V21h14V9.5" />
              <path d="M9 21v-7h6v7" />
            </svg>
          </div>
          <h2>Society</h2>
        </div>

        <div className="signup-left-content">
          <h1>
            Join Your
            <br />
            Society Today
          </h1>

          <p>
            Create an account to access community services,
            stay informed and connect with your society.
          </p>
        </div>

        <div className="signup-building">
          <svg viewBox="0 0 500 230" fill="none">
            <path
              d="M20 205 L480 205"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              d="M90 205 V100 L210 55 L330 100 V205"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              d="M130 205 V125 H180 V205 M220 205 V125 H270 V205"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              d="M110 100 V65 L210 25 L310 65 V100"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              d="M350 205 V125 L410 95 L465 125 V205"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              d="M370 150 H390 V170 H370 Z M420 150 H440 V170 H420 Z"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              d="M145 105 H165 V125 H145 Z M225 105 H245 V125 H225 Z"
              stroke="currentColor"
              strokeWidth="3"
            />
          </svg>
        </div>

        <div className="signup-left-footer">
          © 2026 Society Management. All rights reserved.
        </div>

      </section>

      {/* RIGHT SECTION */}
      <section className="signup-right-section">

        <div className="signup-form-container">

          <button type="button" className="link-button signup-back-link" onClick={onBack}>
            ← Back to Sign In
          </button>

          <div className="signup-heading">
            <span>CREATE ACCOUNT</span>
            <h1>Sign Up</h1>
            <p>Register your account to get started.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate>

            {/* FULL NAME */}
            <div className="signup-field">
              <label>Full Name <span>*</span></label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  setErrors({ ...errors, fullName: "" });
                }}
              />

              {errors.fullName && (
                <p className="signup-error">{errors.fullName}</p>
              )}
            </div>

            {/* MOBILE NUMBER */}
            <div className="signup-field">
              <label>Mobile Number <span>*</span></label>

              <div className="signup-mobile-input">
                <span>+91</span>
                <input
                  type="tel"
                  inputMode="numeric"
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value.replace(/\D/g, "").slice(0, 10));
                    setErrors({ ...errors, mobile: "" });
                  }}
                />
              </div>

              {errors.mobile && (
                <p className="signup-error">{errors.mobile}</p>
              )}
            </div>

            {/* EMAIL */}
            <div className="signup-field">
              <label>Email Address <span>*</span></label>

              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors({ ...errors, email: "" });
                }}
              />

              {errors.email && (
                <p className="signup-error">{errors.email}</p>
              )}
            </div>

            {/* PASSWORD */}
            <div className="signup-field">
              <label>Password <span>*</span></label>

              <div className="signup-password-input">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors({ ...errors, password: "" });
                  }}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {errors.password && (
                <p className="signup-error">{errors.password}</p>
              )}
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="signup-field">
              <label>Confirm Password <span>*</span></label>

              <div className="signup-password-input">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setErrors({ ...errors, confirmPassword: "" });
                  }}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>

              {errors.confirmPassword && (
                <p className="signup-error">{errors.confirmPassword}</p>
              )}
            </div>

            {errors.form && (
              <p className="signup-error" role="alert">{errors.form}</p>
            )}

            {/* CREATE ACCOUNT BUTTON */}
            <button type="submit" className="signup-submit-button">
              Create Account <span>→</span>
            </button>

          </form>

          <div className="signup-divider">
            <span></span>
            <p>Already have an account? <button type="button" className="link-button" onClick={onBack}>Sign In</button></p>
            <span></span>
          </div>

          <div className="signup-security">
            <span>✓</span>
            <p>Your information is safe and secure with us.</p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default SignUp;
