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
        <div className="login-logo"><div className="logo-box">⌂</div><span>[Product Name]</span></div>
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
          <button type="button" className="email-btn" onClick={onEmailLogin}>✉️ &nbsp; Sign in with email & password</button>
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