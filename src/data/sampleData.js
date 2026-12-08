// Made-up records so the dashboard pages are not empty. Replace with real data.

export const sampleVisitors = [
  { id: 1, name: 'Ravi Kumar', mobile: '9000000001', unit: 'A-101', purpose: 'Guest', status: 'Inside', timeIn: '8 Dec, 9:10 am', timeOut: '' },
  { id: 2, name: 'Parcel courier', mobile: '9000000002', unit: 'B-204', purpose: 'Delivery', status: 'Left', timeIn: '8 Dec, 8:40 am', timeOut: '8 Dec, 8:52 am' },
  { id: 3, name: 'Sunita Devi', mobile: '9000000003', unit: 'A-302', purpose: 'Service', status: 'Expected', timeIn: '', timeOut: '' },
]

export const sampleResidents = [
  { id: 1, name: 'Asha Rao', unit: 'A-101', type: 'Owner', mobile: '9000000011' },
  { id: 2, name: 'Imran Sheikh', unit: 'B-204', type: 'Tenant', mobile: '9000000012' },
  { id: 3, name: 'Meera Nair', unit: 'A-302', type: 'Owner', mobile: '9000000013' },
  { id: 4, name: 'Arjun Nair', unit: 'A-302', type: 'Family member', mobile: '9000000014' },
]

export const sampleStaff = [
  { id: 1, name: 'Suresh Patil', role: 'Security guard', shift: 'Morning', mobile: '9000000021', onDuty: true },
  { id: 2, name: 'Deepak Singh', role: 'Security guard', shift: 'Night', mobile: '9000000022', onDuty: false },
  { id: 3, name: 'Lakshmi Iyer', role: 'Housekeeping', shift: 'Morning', mobile: '9000000023', onDuty: true },
]

export const sampleTickets = [
  { id: 1, title: 'Water leaking in the corridor', unit: 'A-302', category: 'Plumbing', priority: 'High', status: 'Open' },
  { id: 2, title: 'Lift light not working', unit: 'B-204', category: 'Electrical', priority: 'Medium', status: 'In progress' },
  { id: 3, title: 'Parking spot marking faded', unit: 'A-101', category: 'Other', priority: 'Low', status: 'Resolved' },
]

export const sampleDevices = [
  { id: 1, name: 'Main Gate tablet', gate: 'Main Gate', type: 'Tablet', online: true },
  { id: 2, name: 'Main Gate barrier', gate: 'Main Gate', type: 'Boom barrier', online: true },
  { id: 3, name: 'Back Gate camera', gate: 'Back Gate', type: 'Camera', online: false },
]

export const emptySociety = { name: '', address: '', city: '', pincode: '', towers: '', units: '', phone: '' }
