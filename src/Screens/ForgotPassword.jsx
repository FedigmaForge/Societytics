import { useState } from "react";
import "./PasswordReset.css";

function ForgotPassword({ onBack, onResetPassword, onPrivacy, onTerms }) {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isSent, setIsSent] = useState(false);

  const handleSendResetLink = (e) => {
    e.preventDefault();

    setEmailError("");
    setIsSent(false);

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!email.trim()) {
      setEmailError("Please enter your email address.");
      return;
    }

    if (!emailPattern.test(email.trim())) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    // FRONTEND DEMONSTRATION ONLY
    // Connect password reset email API here.

    setIsSent(true);
  };

  return (
    <div className="password-reset-page">

      <div className="password-reset-card">

        <span className="reset-step">
          Step 1 · Request a link
        </span>

        <h1>Forgot your password?</h1>

        <p className="reset-description">
          Enter your registered email address. If it has
          an account, we'll send a password reset link
          that works for 30 minutes.
        </p>

        <form onSubmit={handleSendResetLink} noValidate>

          <label
            htmlFor="reset-email"
            className="reset-label"
          >
            Email address
          </label>

          <input
            id="reset-email"
            type="email"
            placeholder="Enter your email address"
            className={`reset-input ${
              emailError ? "reset-input-error" : ""
            }`}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError("");
              setIsSent(false);
            }}
          />

          {emailError && (
            <p className="reset-error">
              {emailError}
            </p>
          )}

          <button
            type="submit"
            className="reset-submit-button"
          >
            Send reset link
          </button>

        </form>

        {isSent && (
          <div className="reset-success" role="status">

            <span>✓</span>

            <div>
              <p>
                Demo: no email is sent yet. Use the link
                below to set a new password.
              </p>

              <button type="button" className="link-button reset-demo-link" onClick={() => onResetPassword(email)}>
                Preview reset password page →
              </button>
            </div>

          </div>
        )}

        <button type="button" className="link-button reset-back-link" onClick={onBack}>
          ← Back to Sign in
        </button>

        <div className="reset-footer">
          <button type="button" className="link-button" onClick={onPrivacy}>Privacy policy</button>
          <span> · </span>
          <button type="button" className="link-button" onClick={onTerms}>Terms of use</button>
        </div>

      </div>

    </div>
  );
}

export default ForgotPassword;