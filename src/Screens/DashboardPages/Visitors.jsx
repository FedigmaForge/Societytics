import { useOutletContext } from 'react-router-dom'
import ListPage from '../../components/ListPage'
import StatusTag from '../../components/StatusTag'

const tones = { Expected: 'warning', Inside: 'good', Left: 'neutral' }

const timeNow = () =>
  new Date().toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })

export default function Visitors() {
  const { visitors, setVisitors } = useOutletContext()

  const update = (id, changes) =>
    setVisitors((list) => list.map((v) => (v.id === id ? { ...v, ...changes } : v)))

  return (
    <ListPage
      title="Visitors and gate"
      description="Add expected visitors, then record when they enter and leave."
      addLabel="Add visitor"
      fields={[
        { name: 'name', label: 'Visitor name', placeholder: 'Full name' },
        { name: 'mobile', label: 'Mobile number', placeholder: '10-digit mobile number' },
        { name: 'unit', label: 'Visiting unit', placeholder: 'e.g. A-101' },
        { name: 'purpose', label: 'Purpose', options: ['Guest', 'Delivery', 'Cab', 'Service'] },
      ]}
      onAdd={(v) => setVisitors((list) => [{ ...v, status: 'Expected', timeIn: '', timeOut: '' }, ...list])}
      items={visitors}
      columns={[
        { key: 'name', label: 'Visitor' },
        { key: 'mobile', label: 'Mobile' },
        { key: 'unit', label: 'Unit' },
        { key: 'purpose', label: 'Purpose' },
        { key: 'status', label: 'Status', render: (v) => <StatusTag tone={tones[v.status]}>{v.status}</StatusTag> },
        { key: 'timeIn', label: 'In' },
        { key: 'timeOut', label: 'Out' },
      ]}
      filterLabel="Status"
      filterOptions={['Expected', 'Inside', 'Left']}
      filterBy={(v) => v.status}
      renderActions={(v) => {
        if (v.status === 'Expected') {
          return <button type="button" className="duplicate-btn" onClick={() => update(v.id, { status: 'Inside', timeIn: timeNow() })}>Check in</button>
        }
        if (v.status === 'Inside') {
          return <button type="button" className="duplicate-btn" onClick={() => update(v.id, { status: 'Left', timeOut: timeNow() })}>Check out</button>
        }
        return '—'
      }}
    />
  )
}
