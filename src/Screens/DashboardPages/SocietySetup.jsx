import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'

const fields = [
  { name: 'name', label: 'Society name' },
  { name: 'address', label: 'Address' },
  { name: 'city', label: 'City' },
  { name: 'pincode', label: 'PIN code', digits: 6 },
  { name: 'towers', label: 'Number of towers', digits: 3 },
  { name: 'units', label: 'Number of units', digits: 5 },
  { name: 'phone', label: 'Facility manager phone', digits: 10 },
]

export default function SocietySetup() {
  const { society, setSociety } = useOutletContext()
  const [form, setForm] = useState(society)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const change = (field, value) => {
    setSaved(false)
    setError('')
    setForm({ ...form, [field.name]: field.digits ? value.replace(/\D/g, '').slice(0, field.digits) : value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) {
      setError('Please enter the society name.')
    } else if (form.pincode && form.pincode.length !== 6) {
      setError('PIN code must have 6 digits.')
    } else if (form.phone && !/^[6-9]\d{9}$/.test(form.phone)) {
      setError('Please enter a valid 10-digit phone number.')
    } else {
      setSociety({ ...form, name: form.name.trim() })
      setSaved(true)
    }
  }

  return (
    <>
      <div className="dash-header">
        <div>
          <h1>Society setup</h1>
          <p>Basic details of your society. The name appears across the dashboard.</p>
        </div>
      </div>
      <form className="dash-card dash-form" onSubmit={handleSubmit} noValidate>
        {fields.map((f) => (
          <label key={f.name}>
            {f.label}
            <input
              name={f.name}
              inputMode={f.digits ? 'numeric' : 'text'}
              value={form[f.name]}
              onChange={(e) => change(f, e.target.value)}
            />
          </label>
        ))}
        {error && <p className="dash-error" role="alert">{error}</p>}
        {saved && <p className="dash-saved" role="status">✓ Saved</p>}
        <button type="submit" className="new-role-btn">Save changes</button>
      </form>
    </>
  )
}
