import { useOutletContext } from 'react-router-dom'

export default function Profile() {
  const { profile, onLogout } = useOutletContext()

  const details = [
    ['Name', profile.name],
    ['Role', profile.role],
    ['Email', profile.email],
    ['Mobile', profile.mobile && `+91 ${profile.mobile}`],
    ['Guard ID', profile.guardId],
  ].filter(([, value]) => value)

  return (
    <>
      <div className="dash-header">
        <div>
          <h1>My profile</h1>
          <p>The account you are signed in with.</p>
        </div>
      </div>
      <div className="dash-card">
        <dl className="profile-list">
          {details.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <button type="button" className="duplicate-btn" onClick={onLogout}>Sign out</button>
      </div>
    </>
  )
}
