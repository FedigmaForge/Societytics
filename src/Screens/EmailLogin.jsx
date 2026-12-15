import { useState } from 'react'
import { signInWithEmail } from '../services/auth'
import './EmailLogin.css'

export default function EmailLogin({ onPrivacy, onTerms, onSignIn, onGuard, onMobileOtp, onForgotPassword, onSignUp }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)

  const handleSignIn = async () => {
    if (!email || !password) {
      alert('Please enter email and password')
      return
    }
    try {
      await signInWithEmail(email, password)
    } catch (error) {
      alert(error.message)
      return
    }
    onSignIn()
  }

  return (
    <div className="email-page">
      <div className="email-left">
        <div className="email-logo"><div className="logo-box">⌂</div><span>[Product Name]</span></div>
        <h1>Your community, from<br />the gate to the ledger.</h1>
        <p>Visitor entry, maintenance dues, helpdesk tickets, amenity bookings and notices — all with one login.</p>
        <div className="buildings"><div className="b1"></div><div className="b2"></div><div className="b3"></div><div className="b4"></div></div>
      </div>

      <div className="email-right">
        <div className="email-right-inner">
          <h2>Sign in with email</h2>
          <p className="email-desc">For committee members, treasurers, facility and property managers, and builder teams.</p>
          <label className="email-label">Work email</label>
          <input type="email" className="email-input" placeholder="name@yoursociety.in" onChange={(e) => setEmail(e.target.value)} />
          <div className="pass-row">
            <label className="email-label">Password</label>
            <button type="button" className="link-button forgot" onClick={onForgotPassword}>Forgot password?</button>
          </div>
          <div className="pass-input">
            <input type={show ? 'text' : 'password'} placeholder="Enter your password" onChange={(e) => setPassword(e.target.value)} />
            <span onClick={() => setShow(!show)} className="eye-btn" style={{ cursor: 'pointer', display: 'flex' }}>
  {show ? (
    // Eye OFF - when password is showing
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ) : (
    // Eye ON - when password is hidden
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )}
</span>
          </div>
          <div className="info-box"><span>🛡️</span><p>Accounts that handle dues, ledgers or AGM votes also confirm a code sent to your phone on every new device.</p></div>
          <button type="button" className="signin-btn" onClick={handleSignIn}>Sign in</button>
          <button type="button" className="otp-instead-btn" onClick={onMobileOtp}>Use mobile OTP instead</button>
        
       <button type="button" className="otp-instead-btn" onClick={onGuard}> Guard Sign In</button>
       </div>
        <div className="email-footer">
          <p>Not registered yet? Your society office or property manager can add you.</p>
          <p>Don't have an account? <button type="button" className="link-button" onClick={onSignUp}><u>Sign up</u></button></p>
          <p><u onClick={onPrivacy} style={{ cursor: 'pointer' }}>Privacy policy</u> · <u onClick={onTerms} style={{ cursor: 'pointer' }}>Terms of use</u></p>
        </div>
      </div>
    </div>
  )
}