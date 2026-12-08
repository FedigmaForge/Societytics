import { useOutletContext } from 'react-router-dom'
import ListPage from '../../components/ListPage'

const types = ['Owner', 'Tenant', 'Family member']

export default function Residents() {
  const { residents, setResidents } = useOutletContext()

  const remove = (resident) => {
    if (window.confirm(`Remove ${resident.name} from ${resident.unit}?`)) {
      setResidents((list) => list.filter((r) => r.id !== resident.id))
    }
  }

  return (
    <ListPage
      title="Residents"
      description="Owners, tenants and family members, by unit."
      addLabel="Add resident"
      fields={[
        { name: 'name', label: 'Full name', placeholder: 'Full name' },
        { name: 'unit', label: 'Unit', placeholder: 'e.g. A-101' },
        { name: 'type', label: 'Resident type', options: types },
        { name: 'mobile', label: 'Mobile number', placeholder: '10-digit mobile number' },
      ]}
      onAdd={(r) => setResidents((list) => [r, ...list])}
      items={residents}
      columns={[
        { key: 'name', label: 'Name' },
        { key: 'unit', label: 'Unit' },
        { key: 'type', label: 'Type' },
        { key: 'mobile', label: 'Mobile' },
      ]}
      filterLabel="Type"
      filterOptions={types}
      filterBy={(r) => r.type}
      renderActions={(r) => <button type="button" className="duplicate-btn" onClick={() => remove(r)}>Remove</button>}
    />
  )
}
