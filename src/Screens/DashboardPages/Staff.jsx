import { useOutletContext } from 'react-router-dom'
import ListPage from '../../components/ListPage'
import StatusTag from '../../components/StatusTag'

const roles = ['Security guard', 'Housekeeping', 'Electrician', 'Plumber', 'Gardener', 'Facility manager']

export default function Staff() {
  const { staff, setStaff } = useOutletContext()

  const toggleDuty = (id) =>
    setStaff((list) => list.map((s) => (s.id === id ? { ...s, onDuty: !s.onDuty } : s)))

  const remove = (person) => {
    if (window.confirm(`Remove ${person.name} from staff?`)) {
      setStaff((list) => list.filter((s) => s.id !== person.id))
    }
  }

  return (
    <ListPage
      title="Staff and guards"
      description="Everyone who works here, their shift and who is on duty."
      addLabel="Add staff"
      fields={[
        { name: 'name', label: 'Full name', placeholder: 'Full name' },
        { name: 'role', label: 'Job', options: roles },
        { name: 'shift', label: 'Shift', options: ['Morning', 'Evening', 'Night'] },
        { name: 'mobile', label: 'Mobile number', placeholder: '10-digit mobile number' },
      ]}
      onAdd={(s) => setStaff((list) => [{ ...s, onDuty: false }, ...list])}
      items={staff}
      columns={[
        { key: 'name', label: 'Name' },
        { key: 'role', label: 'Job' },
        { key: 'shift', label: 'Shift' },
        { key: 'mobile', label: 'Mobile' },
        { key: 'onDuty', label: 'Status', render: (s) => <StatusTag tone={s.onDuty ? 'good' : 'neutral'}>{s.onDuty ? 'On duty' : 'Off duty'}</StatusTag> },
      ]}
      filterLabel="Job"
      filterOptions={roles}
      filterBy={(s) => s.role}
      renderActions={(s) => (
        <div className="dash-actions">
          <button type="button" className="duplicate-btn" onClick={() => toggleDuty(s.id)}>{s.onDuty ? 'End duty' : 'Start duty'}</button>
          <button type="button" className="duplicate-btn" onClick={() => remove(s)}>Remove</button>
        </div>
      )}
    />
  )
}
