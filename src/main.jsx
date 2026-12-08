import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { registerUser } from './services/auth'
import './index.css'

// Ready-made account for local testing (npm run dev). Not included in the published app.
if (import.meta.env.DEV) {
  registerUser({
    fullName: 'Demo Admin',
    mobile: '9876543210',
    email: 'demo@society.com',
    password: 'Demo@12345',
  }).catch(() => {}) // already created
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)