import { useState } from 'react'

const emptyForm = (fields) =>
  Object.fromEntries(fields.map((f) => [f.name, f.options ? f.options[0] : '']))

// Shared layout for dashboard pages: heading, add form, search, filter and table.
export default function ListPage({
  title, description, addLabel, fields, onAdd, items, columns, filterLabel, filterOptions, filterBy, renderActions,
}) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(() => emptyForm(fields))
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const closeForm = () => {
    setShowForm(false)
    setForm(emptyForm(fields))
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const values = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]))
    const missing = fields.find((f) => !values[f.name])
    if (missing) {
      setError(`Please enter: ${missing.label}.`)
      return
    }
    if ('mobile' in values && !/^[6-9]\d{9}$/.test(values.mobile)) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }
    onAdd({ id: Date.now(), ...values })
    closeForm()
    // Make sure the new record is visible
    setSearch('')
    setFilter('All')
  }

  const query = search.trim().toLowerCase()
  const visible = items.filter(
    (item) =>
      (filter === 'All' || filterBy(item) === filter) &&
      columns.some((c) => String(item[c.key] ?? '').toLowerCase().includes(query)),
  )

  return (
    <>
      <div className="dash-header">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <button type="button" className="new-role-btn" onClick={showForm ? closeForm : () => setShowForm(true)}>
          {showForm ? 'Cancel' : `+ ${addLabel}`}
        </button>
      </div>

      {showForm && (
        <form className="dash-card dash-form" onSubmit={handleSubmit} noValidate>
          {fields.map((f) => (
            <label key={f.name}>
              {f.label}
              {f.options ? (
                <select value={form[f.name]} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}>
                  {f.options.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input
                  type={f.name === 'mobile' ? 'tel' : 'text'}
                  maxLength={f.name === 'mobile' ? 10 : 80}
                  placeholder={f.placeholder}
                  value={form[f.name]}
                  onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                />
              )}
            </label>
          ))}
          {error && <p className="dash-error" role="alert">{error}</p>}
          <button type="submit" className="new-role-btn">Save</button>
        </form>
      )}

      <div className="dash-card">
        <div className="dash-filters">
          <input type="search" aria-label={`Search ${title}`} placeholder="Search this list" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select aria-label={filterLabel} value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">{filterLabel}: All</option>
            {filterOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="dash-table-wrap">
          <table className="perm-table">
            <thead>
              <tr>{columns.map((c) => <th key={c.key}>{c.label}</th>)}<th>Action</th></tr>
            </thead>
            <tbody>
              {visible.map((item) => (
                <tr key={item.id}>
                  {columns.map((c) => <td key={c.key}>{c.render ? c.render(item) : item[c.key] || '—'}</td>)}
                  <td>{renderActions(item)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {visible.length === 0 && <p className="dash-empty">Nothing to show.</p>}
      </div>
    </>
  )
}
