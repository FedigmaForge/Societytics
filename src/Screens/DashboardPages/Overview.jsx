import { Link, useOutletContext } from 'react-router-dom'
import StatusTag from '../../components/StatusTag'

export default function Overview() {
  const { visitors, residents, staff, tickets, devices, societyName } = useOutletContext()

  const inside = visitors.filter((v) => v.status === 'Inside')
  const openTickets = tickets.filter((t) => t.status !== 'Resolved')
  const offline = devices.filter((d) => !d.online).length

  const stats = [
    { label: 'Visitors inside', value: inside.length, note: `${visitors.filter((v) => v.status === 'Expected').length} expected`, to: 'visitors' },
    { label: 'Residents', value: residents.length, note: `in ${new Set(residents.map((r) => r.unit)).size} units`, to: 'residents' },
    { label: 'Staff on duty', value: staff.filter((s) => s.onDuty).length, note: `of ${staff.length} staff`, to: 'staff' },
    { label: 'Unresolved tickets', value: openTickets.length, note: `${openTickets.filter((t) => t.priority === 'High').length} high priority`, to: 'helpdesk' },
    { label: 'Devices online', value: devices.length - offline, note: `${offline} offline`, to: 'gates' },
  ]

  return (
    <>
      <div className="dash-header">
        <div>
          <h1>Dashboard</h1>
          <p>What is happening in {societyName} right now.</p>
        </div>
      </div>

      <div className="stat-row">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className="stat-tile">
            <span>{s.label}</span>
            <strong>{s.value}</strong>
            <small>{s.note}</small>
          </Link>
        ))}
      </div>

      <div className="overview-grid">
        <section className="dash-card">
          <h2>Visitors inside</h2>
          {inside.slice(0, 5).map((v) => (
            <div key={v.id} className="overview-item">
              <span><b>{v.name}</b><br /><small>{v.purpose} · {v.unit}</small></span>
              <small>{v.timeIn}</small>
            </div>
          ))}
          {inside.length === 0 && <p className="dash-empty">No visitors inside.</p>}
          <Link to="visitors" className="link">View all visitors</Link>
        </section>

        <section className="dash-card">
          <h2>Unresolved tickets</h2>
          {openTickets.slice(0, 5).map((t) => (
            <div key={t.id} className="overview-item">
              <span><b>{t.title}</b><br /><small>{t.category} · {t.unit}</small></span>
              <StatusTag tone={t.status === 'Open' ? 'critical' : 'warning'}>{t.status}</StatusTag>
            </div>
          ))}
          {openTickets.length === 0 && <p className="dash-empty">No unresolved tickets.</p>}
          <Link to="helpdesk" className="link">View all tickets</Link>
        </section>
      </div>
    </>
  )
}
