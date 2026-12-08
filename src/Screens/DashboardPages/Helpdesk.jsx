import { useOutletContext } from 'react-router-dom'
import ListPage from '../../components/ListPage'
import StatusTag from '../../components/StatusTag'

const statuses = ['Open', 'In progress', 'Resolved']
const tones = { Open: 'critical', 'In progress': 'warning', Resolved: 'good' }

export default function Helpdesk() {
  const { tickets, setTickets } = useOutletContext()

  const setStatus = (id, status) =>
    setTickets((list) => list.map((t) => (t.id === id ? { ...t, status } : t)))

  return (
    <ListPage
      title="Helpdesk"
      description="Complaints and requests from residents."
      addLabel="New ticket"
      fields={[
        { name: 'title', label: 'Problem', placeholder: 'What needs fixing?' },
        { name: 'unit', label: 'Unit', placeholder: 'e.g. A-101' },
        { name: 'category', label: 'Category', options: ['Plumbing', 'Electrical', 'Cleaning', 'Security', 'Other'] },
        { name: 'priority', label: 'Priority', options: ['Low', 'Medium', 'High'] },
      ]}
      onAdd={(t) => setTickets((list) => [{ ...t, status: 'Open' }, ...list])}
      items={tickets}
      columns={[
        { key: 'title', label: 'Problem' },
        { key: 'unit', label: 'Unit' },
        { key: 'category', label: 'Category' },
        { key: 'priority', label: 'Priority' },
        { key: 'status', label: 'Status', render: (t) => <StatusTag tone={tones[t.status]}>{t.status}</StatusTag> },
      ]}
      filterLabel="Status"
      filterOptions={statuses}
      filterBy={(t) => t.status}
      renderActions={(t) => (
        <select className="duplicate-btn" aria-label={`Change status of ${t.title}`} value={t.status} onChange={(e) => setStatus(t.id, e.target.value)}>
          {statuses.map((s) => <option key={s}>{s}</option>)}
        </select>
      )}
    />
  )
}
