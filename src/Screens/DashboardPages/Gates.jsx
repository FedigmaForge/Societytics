import { useOutletContext } from 'react-router-dom'
import ListPage from '../../components/ListPage'
import StatusTag from '../../components/StatusTag'

export default function Gates() {
  const { devices, setDevices } = useOutletContext()

  const toggleOnline = (id) =>
    setDevices((list) => list.map((d) => (d.id === id ? { ...d, online: !d.online } : d)))

  const remove = (device) => {
    if (window.confirm(`Remove ${device.name}?`)) {
      setDevices((list) => list.filter((d) => d.id !== device.id))
    }
  }

  return (
    <ListPage
      title="Gates and devices"
      description="Tablets, barriers and cameras at each gate. Status is set by hand until devices are connected."
      addLabel="Add device"
      fields={[
        { name: 'name', label: 'Device name', placeholder: 'e.g. Main Gate tablet' },
        { name: 'gate', label: 'Gate', placeholder: 'e.g. Main Gate' },
        { name: 'type', label: 'Device type', options: ['Tablet', 'Boom barrier', 'Camera', 'Intercom'] },
      ]}
      onAdd={(d) => setDevices((list) => [{ ...d, online: false }, ...list])}
      items={devices}
      columns={[
        { key: 'name', label: 'Device' },
        { key: 'gate', label: 'Gate' },
        { key: 'type', label: 'Type' },
        { key: 'online', label: 'Status', render: (d) => <StatusTag tone={d.online ? 'good' : 'critical'}>{d.online ? 'Online' : 'Offline'}</StatusTag> },
      ]}
      filterLabel="Status"
      filterOptions={['Online', 'Offline']}
      filterBy={(d) => (d.online ? 'Online' : 'Offline')}
      renderActions={(d) => (
        <div className="dash-actions">
          <button type="button" className="duplicate-btn" onClick={() => toggleOnline(d.id)}>{d.online ? 'Mark offline' : 'Mark online'}</button>
          <button type="button" className="duplicate-btn" onClick={() => remove(d)}>Remove</button>
        </div>
      )}
    />
  )
}
