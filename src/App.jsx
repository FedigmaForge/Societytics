import { useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Login from './Screens/Login'
import OTP from './Screens/OTP'
import EmailLogin from './Screens/EmailLogin'
import Dashboard from './Screens/Dashboard' 
import PrivacyPolicy from './Screens/PrivacyPolicy'
import TermsOfUse from './Screens/TermsOfUse'
import GuardLogin from './Screens/GuardLogin'
import SignUp from './Screens/SignUp'
import GuardSignUp from './Screens/GuardSignUp'
import ForgotPassword from './Screens/ForgotPassword'
import ResetPassword from './Screens/ResetPassword'
import Home from './Screens/Home'
import Overview from './Screens/DashboardPages/Overview'
import Visitors from './Screens/DashboardPages/Visitors'
import Residents from './Screens/DashboardPages/Residents'
import StaffAndGuards from "./Screens/DashboardPages/StaffAndGuards"
import Helpdesk from './Screens/DashboardPages/Helpdesk'
import SocietySetup from './Screens/DashboardPages/SocietySetup'
import Gates from './Screens/GatesDevicesNew'
import DevicesSync from './Screens/DevicesSync'
import Roles from './Screens/DashboardPages/Roles'
import Profile from './Screens/DashboardPages/Profile'
import { getSession, signInWithMobile, signOut } from './services/auth'

// Sends anyone who is not signed in back to the login page
function RequireAuth({ children }) {
  return getSession() ? children : <Navigate to="/" replace />
}
//commont adding 
export default function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const [phone, setPhone] = useState('')

  const legalLinks = {
    onPrivacy: () => navigate('/privacy-policy'),
    onTerms: () => navigate('/terms-of-use'),
  }

  // Return to the previous page, or to login if this page was opened directly
  const goBack = () => (location.key === 'default' ? navigate('/') : navigate(-1))

  const logout = () => {
    signOut()
    navigate('/', { replace: true })
  }

  const resetEmail = location.state?.email

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Login
            onSendOTP={(mobile) => {
              setPhone(mobile)
              navigate('/otp')
            }}
            onEmailLogin={() => navigate('/email-login')}
            onSignUp={() => navigate('/signup')}
            {...legalLinks}
          />
        }
      />
      <Route
        path="/otp"
        element={
          phone ? (
            <OTP
              phone={phone}
              onBack={() => navigate('/')}
              onVerify={() => {
                signInWithMobile(phone)
                alert('OTP Verified! Welcome')
                navigate('/home', { replace: true })
              }}
              {...legalLinks}
            />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="/email-login"
        element={
          <EmailLogin
            onSignIn={() => navigate('/dashboard', { replace: true })}
            onGuard={() => navigate('/guard-login')}
            onMobileOtp={() => navigate('/')}
            onForgotPassword={() => navigate('/forgot-password')}
            onSignUp={() => navigate('/signup')}
            {...legalLinks}
          />
        }
      />
      <Route
        path="/guard-login"
        element={
          <GuardLogin
            onBack={() => navigate('/email-login')}
            onSignUp={() => navigate('/guard-signup')}
            onSignIn={() => navigate('/dashboard', { replace: true })}
          />
        }
      />
      <Route
        path="/signup"
        element={
          <SignUp
            onBack={() => navigate('/')}
            onRegistered={() => navigate('/email-login', { replace: true })}
          />
        }
      />
      <Route
        path="/guard-signup"
        element={<GuardSignUp onBack={() => navigate('/guard-login')} />}
      />
      <Route
        path="/forgot-password"
        element={
          <ForgotPassword
            onBack={() => navigate('/email-login')}
            onResetPassword={(email) => navigate('/reset-password', { state: { email } })}
            {...legalLinks}
          />
        }
      />
      <Route
        path="/reset-password"
        element={
          resetEmail ? (
            <ResetPassword
              email={resetEmail}
              onBack={() => navigate('/email-login')}
              onRequestLink={() => navigate('/forgot-password')}
              {...legalLinks}
            />
          ) : (
            <Navigate to="/forgot-password" replace />
          )
        }
      />
      <Route path="/privacy-policy" element={<PrivacyPolicy onBack={goBack} />} />
      <Route path="/terms-of-use" element={<TermsOfUse onBack={goBack} />} />
      <Route path="/home" element={<RequireAuth><Home onLogout={logout} /></RequireAuth>} />
      <Route path="/dashboard" element={<RequireAuth><Dashboard onLogout={logout} /></RequireAuth>}>
        <Route index element={<Overview />} />
        <Route path="visitors" element={<Visitors />} />
        <Route path="residents" element={<Residents />} />
        <Route path="staff" element={<StaffAndGuards />} />
        <Route path="helpdesk" element={<Helpdesk />} />
        <Route path="setup" element={<SocietySetup />} />
        <Route path="gates" element={<Gates />} />
        <Route path="devices-sync" element={<DevicesSync />} />
        <Route path="roles" element={<Roles />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
