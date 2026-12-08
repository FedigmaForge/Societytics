import { useState } from "react";
import { resetPassword } from "../services/auth";
import "./PasswordReset.css";

function ResetPassword({ email, onBack, onRequestLink, onPrivacy, onTerms }) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [passwordError, setPasswordError] =
    useState("");

  const [confirmError, setConfirmError] =
    useState("");

  const [isSuccess, setIsSuccess] = useState(false);

  const handleResetPassword = async (e) => {
    e.preventDefault();

    setPasswordError("");
    setConfirmError("");

    let isValid = true;

    // NEW PASSWORD VALIDATION

    if (!password) {
      setPasswordError("Please enter a new password.");
      isValid = false;
    } else if (password.length < 10) {
      setPasswordError(
        "Password must contain at least 10 characters."
      );
      isValid = false;
    } else if (
      !/[a-zA-Z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      setPasswordError(
        "Password must contain at least one letter and one number."
      );
      isValid = false;
    }

    // CONFIRM PASSWORD VALIDATION

    if (!confirmPassword) {
      setConfirmError("Please confirm your password.");
      isValid = false;
    } else if (password !== confirmPassword) {
      setConfirmError("Passwords don't match.");
      isValid = false;
    }

    if (!isValid) return;

    try {
      await resetPassword(email, password);
    } catch (error) {
      setPasswordError(error.message);
      return;
    }

    setIsSuccess(true);
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="password-reset-page">

      <div className="password-reset-card">

        <span className="reset-step">
          Step 2 · Reset password
        </span>

        <h1>Set a new password</h1>

        <p className="reset-description">
          Create a strong new password for your account.
        </p>

        {!isSuccess ? (

          <form onSubmit={handleResetPassword}>

            {/* NEW PASSWORD */}

            <label
              htmlFor="new-password"
              className="reset-label"
            >
              New password
            </label>

            <div className="reset-password-wrapper">

              <input
                id="new-password"
                type={showPassword ? "text" : "password"}
                placeholder="At least 10 characters"
                autoComplete="new-password"
                className={`reset-input ${
                  passwordError ? "reset-input-error" : ""
                }`}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                  setConfirmError("");
                }}
              />

              <button
                type="button"
                className="reset-toggle-password"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

            {passwordError && (
              <p className="reset-error">
                {passwordError}
              </p>
            )}

            {/* CONFIRM PASSWORD */}

            <label
              htmlFor="confirm-password"
              className="reset-label"
            >
              Confirm new password
            </label>

            <div className="reset-password-wrapper">

              <input
                id="confirm-password"
                type={
                  showConfirmPassword ? "text" : "password"
                }
                placeholder="Type it again"
                autoComplete="new-password"
                className={`reset-input ${
                  confirmError ? "reset-input-error" : ""
                }`}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setConfirmError("");
                }}
              />

              <button
                type="button"
                className="reset-toggle-password"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>

            </div>

            {confirmError && (
              <p className="reset-error">
                {confirmError}
              </p>
            )}

            <div className="reset-password-rules">
              Password must contain at least 10
              characters, one letter and one number.
            </div>

            <button
              type="submit"
              className="reset-submit-button"
            >
              Save new password
            </button>

          </form>

        ) : (

          <div className="reset-success" role="status">
            <span>✓</span>

            <div>
              <strong>Password updated</strong>

              <p>
                You can now sign in with your new password.
              </p>
            </div>

          </div>

        )}

        <button type="button" className="link-button reset-back-link" onClick={onBack}>
          ← Back to Sign in
        </button>

        <button type="button" className="link-button reset-request-link" onClick={onRequestLink}>
          Request a new reset link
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

export default ResetPassword;