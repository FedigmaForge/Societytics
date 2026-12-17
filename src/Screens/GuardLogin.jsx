import { useState } from "react";
import { signInGuard } from "../services/auth";
import "./GuardLogin.css";

 export default function GuardLogin({ onBack, onSignUp, onSignIn }) {
  const [guardId, setGuardId] = useState("");
  const [mobile, setMobile] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false)

  const handleGuardLogin = async () => {
    if (!guardId || !mobile || !pin) {
      alert("Please fill all fields");
      return;
    }
    if (mobile.length !== 10) {
      alert("Enter 10-digit mobile number");
      return;
    }
    if (pin.length !== 4) {
      alert("Enter your 4-digit PIN");
      return;
    }
    try {
      await signInGuard({ guardId, mobile, pin });
    } catch (error) {
      alert(error.message);
      return;
    }
    onSignIn();
  };

  return (
    <div className="guard-container">
           {/* LEFT SIDE */}
      <div className="guard-left">
        <div className="guard-logo">
<div className="guard-logo-icon">
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18" />
    <path d="M5 21V7l7-4 7 4v14" />
    <path d="M9 21v-6h6v6" />
  </svg>
</div>
          <h2>Society</h2>
        </div>
        <div>
          <h1>Join Your<br />Society Today</h1>
          <p className="guard-left-text">Create an account to access community services, stay</p>
        </div>
        <p className="guard-copyright">© 2026 Society Management. All rights reserved</p>
      </div>

      {/* RIGHT SIDE */}
      <div className="guard-right">
        <p onClick={onBack} className="guard-back">← Back to Sign In</p>
        <h1 className="guard-title">Guard Sign In</h1>
        <p className="guard-subtitle">Login as guard to get started</p>

        <label>Guard ID *</label>
        <input className="guard-input" value={guardId} onChange={(e) => setGuardId(e.target.value)} placeholder="Enter your guard ID" />

        <label>Mobile Number *</label>
        <div className="guard-mobile-row">
          <span className="guard-prefix">+91</span>
          <input className="guard-input-mobile" value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit mobile number" />
        </div>

        <label>4-digit PIN *</label>
        <div className="guard-pass-row">
          <input className="guard-input-pass" type={showPin ? "text" : "password"} inputMode="numeric" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="Enter 4-digit PIN" />
          <button onClick={() => setShowPin(!showPin)} className="guard-show-btn">{showPin ? "Hide" : "Show"}</button>
        </div>

        <button onClick={handleGuardLogin} className="guard-login-btn">Sign In as Guard →</button>

        <p className="guard-signup-row">New guard? <button type="button" className="link-button guard-back" onClick={onSignUp}>Create an account</button></p>

        <div className="guard-secure">✅ Your information is safe and secure with us.</div>
      </div>
    </div>
  );
}