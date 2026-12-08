
import { useState } from "react";
import { registerGuard } from "../services/auth";
import "./GuardSignUp.css";

function GuardSignUp({ onBack }) {
  const [fullName, setFullName] = useState("");
  const [guardId, setGuardId] = useState("");
  const [mobile, setMobile] = useState("");
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    if (!fullName.trim()) {
      setMessage("Please enter your full name.");
      setMessageType("error");
      return;
    }

    if (!guardId.trim()) {
      setMessage("Please enter your Guard ID.");
      setMessageType("error");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setMessage("Please enter a valid 10-digit mobile number.");
      setMessageType("error");
      return;
    }

    if (!/^\d{4}$/.test(pin)) {
      setMessage("Please create a valid 4-digit PIN.");
      setMessageType("error");
      return;
    }

    if (pin !== confirmPin) {
      setMessage("PIN and Confirm PIN do not match.");
      setMessageType("error");
      return;
    }

    try {
      await registerGuard({ fullName, guardId, mobile, pin });
    } catch (error) {
      setMessage(error.message);
      setMessageType("error");
      return;
    }

    setMessage("Account created. You can now sign in with your Guard ID and PIN.");
    setMessageType("success");
  };

  return (
    <div className="guard-signup-page">

      {/* LEFT SECTION */}

      <section className="guard-signup-left">

        <div className="guard-signup-brand">
          <div className="guard-signup-logo">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>

          <h2>Society Gate</h2>
        </div>

        <div className="guard-signup-left-content">
          <span className="guard-signup-label">
            SECURITY TEAM
          </span>

          <h1>
            Join Your
            <br />
            Security Team
          </h1>

          <p>
            Create your guard account to access your assigned
            society gate and manage your daily security duties.
          </p>

          <div className="guard-signup-info">
            <div className="guard-signup-info-icon">
              ✓
            </div>

            <div>
              <h3>Secure Registration</h3>
              <p>
                Your Guard ID is provided by your facility manager.
              </p>
            </div>
          </div>

          <div className="guard-signup-info">
            <div className="guard-signup-info-icon">
              ✓
            </div>

            <div>
              <h3>Easy Access</h3>
              <p>
                Use your registered mobile number and PIN to sign in.
              </p>
            </div>
          </div>
        </div>

        <div className="guard-signup-footer">
          © 2026 Society Gate. All rights reserved.
        </div>

      </section>

      {/* RIGHT SECTION */}

      <section className="guard-signup-right">

        <div className="guard-signup-form-container">

          <div className="guard-signup-heading">
            <span>NEW GUARD ACCOUNT</span>

            <h1>Create Account</h1>

            <p>
              Enter your details to register as a security guard.
            </p>
          </div>

          <form onSubmit={handleRegister}>

            {/* FULL NAME */}

            <div className="guard-signup-field">
              <label htmlFor="guard-fullname">
                Full Name
              </label>

              <input
                id="guard-fullname"
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            {/* GUARD ID */}

            <div className="guard-signup-field">
              <label htmlFor="guard-id">
                Guard ID
              </label>

              <input
                id="guard-id"
                type="text"
                placeholder="Enter your Guard ID"
                value={guardId}
                onChange={(e) => setGuardId(e.target.value)}
              />
            </div>

            {/* MOBILE NUMBER */}

            <div className="guard-signup-field">
              <label htmlFor="guard-mobile">
                Mobile Number
              </label>

              <div className="guard-signup-mobile-input">
                <span>+91</span>

                <input
                  id="guard-mobile"
                  type="tel"
                  placeholder="10-digit mobile number"
                  maxLength="10"
                  value={mobile}
                  onChange={(e) =>
                    setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                />
              </div>
            </div>

            {/* CREATE PIN */}

            <div className="guard-signup-field">
              <label htmlFor="guard-pin">
                Create 4-digit PIN
              </label>

              <input
                id="guard-pin"
                type="password"
                placeholder="Enter 4-digit PIN"
                inputMode="numeric"
                maxLength="4"
                value={pin}
                onChange={(e) =>
                  setPin(e.target.value.replace(/\D/g, "").slice(0, 4))
                }
              />
            </div>

            {/* CONFIRM PIN */}

            <div className="guard-signup-field">
              <label htmlFor="guard-confirm-pin">
                Confirm PIN
              </label>

              <input
                id="guard-confirm-pin"
                type="password"
                placeholder="Re-enter your 4-digit PIN"
                inputMode="numeric"
                maxLength="4"
                value={confirmPin}
                onChange={(e) =>
                  setConfirmPin(
                    e.target.value.replace(/\D/g, "").slice(0, 4)
                  )
                }
              />
            </div>

            {/* MESSAGE */}

            {message && (
              <div className={`guard-signup-message ${messageType}`}>
                {message}
              </div>
            )}

            {/* REGISTER BUTTON */}

            <button
              type="submit"
              className="guard-signup-register-button"
            >
              Register Guard
            </button>

          </form>

          {/* SIGN IN LINK */}

          <div className="guard-signup-login-link">
            Already registered?

            <button type="button" className="link-button" onClick={onBack}>
              Guard Sign In
            </button>
          </div>

          <p className="guard-signup-note">
            Note: Your Guard ID must be provided by your
            society facility manager.
          </p>

        </div>

      </section>

    </div>
  );
}

export default GuardSignUp;
