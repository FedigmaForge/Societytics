import { useState } from 'react'
import './Login.css'

export default function Login({ onSendOTP, onEmailLogin, onSignUp, onPrivacy, onTerms }) {
  const [mobile, setMobile] = useState('')

  const goToOTP = () => {
    if (mobile.length !== 10) {
      alert('Please enter 10 digits')
      return
    }
    onSendOTP(mobile)
  }

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-logo"><div className="login-logo-box">
           <svg
             width="28"
             height="28"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             strokeWidth="1.8"
             strokeLinecap="round"
             strokeLinejoin="round"
    >
             <path d="M3 10L12 3L21 10" />
             <path d="M5 9V21H10V14H14V21H19V9" />
           </svg>
          </div><span>[Product Name]</span></div>
        <h1>Your community, from<br />the gate to the ledger.</h1>
        <p>Visitor entry, maintenance dues, helpdesk tickets, amenity bookings and notices — all with one login.</p>
        <div className="buildings"><div className="b1"></div><div className="b2"></div><div className="b3"></div><div className="b4"></div></div>
      </div>

      <div className="login-right">
        <div className="login-right-inner">
          <h2>Sign in</h2>
          <p className="login-desc">Residents, owners and tenants — use the mobile number registered with your society or property.</p>
          <label className="login-label">Mobile number</label>
          <div className="mobile-input">
            <span>+91</span>
            <input type="tel" placeholder="10-digit mobile number" onChange={(e) => setMobile(e.target.value)} maxLength={10} />
          </div>
          <button type="button" className="send-otp-btn" onClick={goToOTP}>Send OTP</button>
          <div className="or-line"><span>committee, staff or builder?</span></div>
          <button type="button" className="email-btn" onClick={onEmailLogin}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"   
              strokeLinejoin="round"
              >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7L12 13L21 7" />
            </svg>
            <span> Sign in with email & password</span>
          </button>
        </div>

        <div className="login-footer">
          <p>Not registered yet? Your society office or property manager can add you.</p>
          <p>Don't have an account? <button type="button" className="link-button" onClick={onSignUp}><u>Sign up</u></button></p>
          <p><u onClick={onPrivacy} style={{ cursor: 'pointer' }}>Privacy policy</u> · <u onClick={onTerms} style={{ cursor: 'pointer' }}>Terms of use</u></p>
        </div>
      </div>
    </div>
  )
}