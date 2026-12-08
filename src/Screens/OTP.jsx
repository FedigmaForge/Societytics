import { useState } from 'react'
import './OTP.css'

export default function OTP({ phone, onBack, onVerify, onPrivacy, onTerms }) {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])

  const handleChange = (value, index) => {
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1)
    setOtp(newOtp)
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus()
    }
  }

  return (
    <div className="otp-page">
      <div className="otp-left">
        <div className="otp-logo"><span>[Product Name]</span></div>
        <h1>Your community, from<br />the gate to the ledger.</h1>
        <p>Visitor entry, maintenance dues, helpdesk tickets, amenity bookings and notices — all with one login.</p>
        <div className="buildings"><div className="b1"></div><div className="b2"></div><div className="b3"></div><div className="b4"></div></div>
      </div>

      <div className="otp-right">
        <div className="otp-right-inner">
          <button className="change-num" onClick={onBack}>← Change number</button>
          <h2>Enter OTP</h2>
          <p className="otp-sent">We sent a 6-digit code to <b>+91 {phone}</b><br />It expires in 2 minutes.</p>
          <label className="otp-label">One-time password</label>
          <div className="otp-boxes">
            {otp.map((digit, i) => (
              <input key={i} id={`otp-${i}`} type="tel" maxLength={1} onChange={(e) => handleChange(e.target.value, i)} />
            ))}
          </div>
          <p className="resend">Didn't receive it? <span className="call-link">Resend code</span> · <span className="call-link">Call me instead</span></p>
          <button className="verify-btn" onClick={onVerify}>Verify & continue</button>
        </div>

        <div className="otp-footer">
          <p>Not registered yet? Your society office or property manager can add you.</p>
          <p><u onClick={onPrivacy} style={{ cursor: 'pointer' }}>Privacy policy</u> · <u onClick={onTerms} style={{ cursor: 'pointer' }}>Terms of use</u></p>
        </div>
      </div>
    </div>
  )
}