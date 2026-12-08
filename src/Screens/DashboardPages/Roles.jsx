import { useState } from "react";
import { useOutletContext } from "react-router-dom";

const roles = [
  { group: "BUILT-IN ROLES", items: [
    { name: "Society admin", count: 2 },
    { name: "Committee member", count: 5 },
    { name: "Treasurer", count: 1 },
    { name: "Facility manager", count: 1 },
    { name: "Facility staff", count: 6 },
    { name: "Security guard", count: 8 },
  ]},
  { group: "FROM THE UNIT", items: [
    { name: "Owner", count: 286 },
    { name: "Tenant", count: 94 },
    { name: "Family member", count: 32 },
  ]},
  { group: "CUSTOM", items: [
    { name: "Accountant", count: 1 },
  ]},
];

const permissions = [
  { module: "Gate and visitors", view: true, add: false, approve: false, export: true },
  { module: "Residents", view: true, add: false, approve: false, export: true },
  { module: "Staff and guards", view: true, add: false, approve: false, export: false },
  { module: "Helpdesk", view: true, add: false, approve: false, export: false },
  { module: "Society setup", view: true, add: false, approve: false, export: false },
  { module: "Billing and dues", tag: "Phase 2", view: true, add: true, approve: true, export: true },
  { module: "Accounts and ledger", tag: "Phase 2", view: true, add: true, approve: true, export: true },
  { module: "Notices", tag: "Phase 2", view: true, add: true, approve: false, export: false },
  { module: "AGM voting", tag: "Phase 2", view: true, add: false, approve: false, export: true },
  { module: "Roles and permissions", view: false, add: false, approve: false, export: false },
];

export default function Roles() {
  const { societyName } = useOutletContext();
  const [selected, setSelected] = useState("Treasurer");

  return (
    <>
      <div className="dash-header">
        <div>
          <h1>Roles and permissions</h1>
          <p>Who can see and do what in {societyName}. Residents get their role from their unit.</p>
        </div>
        <button className="new-role-btn">+ New role</button>
      </div>

      <div className="dash-content">
        {/* LEFT ROLES LIST */}
        <div className="roles-list">
          {roles.map((g) => (
            <div key={g.group}>
              <p className="group-label">{g.group}</p>
              {g.items.map((r) => (
                <div
                  key={r.name}
                  onClick={() => setSelected(r.name)}
                  className={`role-item ${selected === r.name ? "selected" : ""}`}
                >
                  <span>{r.name}</span>
                  <span>{r.count}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* RIGHT DETAIL */}
        <div className="role-detail">
          <div className="detail-top">
            <div>
              <h2>{selected} <span className="badge">Built-in · read only</span></h2>
              <p><b>vs</b> [Treasurer name] · <span className="link">Add people</span></p>
            </div>
            <div className="detail-right">
              <button className="duplicate-btn">Duplicate as custom role</button>
              <p>🛡 Two-factor sign-in required</p>
            </div>
          </div>

          <table className="perm-table">
            <thead>
              <tr><th>Module</th><th>View</th><th>Add / edit</th><th>Approve</th><th>Export</th></tr>
            </thead>
            <tbody>
              {permissions.map((p) => (
                <tr key={p.module}>
                  <td>{p.module} {p.tag && <span className="phase-tag">{p.tag}</span>}</td>
                  <td>{p.view ? "✓" : "—"}</td>
                  <td>{p.add ? "✓" : "—"}</td>
                  <td>{p.approve ? "✓" : "—"}</td>
                  <td>{p.export ? "✓" : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="log-text">🕒 Every change to a role or its members is logged. Last change: [Admin name] added [Treasurer name], 12 Nov.</p>
        </div>
      </div>
    </>
  );
}
