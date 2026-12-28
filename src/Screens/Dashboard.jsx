// Shared dashboard layout: sidebar and top bar. Each menu option is a page in DashboardPages.
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import useStoredState from "../hooks/useStoredState";
import { getProfile } from "../services/auth";
import {
  emptySociety, sampleDevices, sampleResidents, sampleStaff, sampleTickets, sampleVisitors,
} from "../data/sampleData";
import "./Dashboard.css";

const menu = [
  { group: "DAILY", items: [
    { label: "Dashboard", to: "/dashboard" },
    { label: "Visitors and gate", to: "/dashboard/visitors" },
    { label: "Residents", to: "/dashboard/residents" },
    { label: "Staff and guards", to: "/dashboard/staff" },
    { label: "Helpdesk", to: "/dashboard/helpdesk" },
  ]},
  { group: "SETUP", items: [
    { label: "Society setup", to: "/dashboard/setup" },
    { label: "Gates and devices", to: "/dashboard/gates" },
    { label: "Devices and sync", to: "/dashboard/devices-sync" },
    { label: "Roles and permissions", to: "/dashboard/roles" },
  ]},
];

export default function Dashboard({ onLogout }) {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false)
  const [profile] = useState(getProfile);

  // Kept here so every page shares the same data
  const [visitors, setVisitors] = useStoredState("society.visitors", sampleVisitors);
  const [residents, setResidents] = useStoredState("society.residents", sampleResidents);
  const [staff, setStaff] = useStoredState("society.staff", sampleStaff);
  const [tickets, setTickets] = useStoredState("society.tickets", sampleTickets);
  const [devices, setDevices] = useStoredState("society.devices", sampleDevices);
  const [society, setSociety] = useStoredState("society.details", emptySociety);
  const societyName = society.name || "[Society name]";

  const context = {
    visitors, setVisitors, residents, setResidents, staff, setStaff, tickets, setTickets,
    devices, setDevices, society, setSociety, societyName, profile, onLogout,
  };

  const initials = profile.name.split(/\s+/).map((word) => word[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="dash-layout">
      {/* LEFT SIDEBAR */}
      <aside className="dash-sidebar">
        <div className="logo">🏠 [Product Name]</div>
        <div className="society-select">{societyName}</div>

        <nav aria-label="Dashboard">
          {menu.map((section) => (
            <div key={section.group}>
              <p className="menu-label">{section.group}</p>
              <ul>
                {section.items.map((item) => (
                  <li key={item.to}><NavLink to={item.to} end>{item.label}</NavLink></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <button onClick={onLogout} className="logout-btn">Logout</button>
      </aside>

      {/* MAIN */}
      <main className="dash-main">
        <header className="dash-topbar">
          <input placeholder="Search units, residents, staff" />
          <div className="top-user" style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setShowMenu(!showMenu)}>
  <span>🔔</span>
  <span className="avatar">{initials}</span>
  <span><b>{profile.name}</b><br /><small>{profile.role}</small></span>

  {showMenu && (
    <div style={{
      position: 'absolute',
      top: '55px',
      right: '0',
      background: 'white',
      color: 'black',
      boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
      borderRadius: '8px',
      width: '180px',
      zIndex: 100,
      overflow: 'hidden',
      textAlign: 'left'
    }}>
      <div 
        onClick={() => navigate('/dashboard/profile')}
        style={{ padding: '12px 16px', cursor: 'pointer' }}
      >
        My Profile
      </div>
      <div 
       onClick={onLogout}
        style={{ padding: '12px 16px', cursor: 'pointer', borderTop: '1px solid #eee', color: 'red' }}
      >
        Sign out
      </div>
    </div>
  )}
</div>
        </header>

        <Outlet context={context} />
      </main>
    </div>
  );
}
 