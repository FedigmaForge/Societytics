import React, { useState } from "react";
import "./DevicesSync.css";

const tablets = [
  { id: "DEV-B-SVC-01", society: "[Society B]", gate: "Service Gate - Tablet 1", status: "Offline", lastSync: "1 h 12 min ago", waiting: 14, app: "1.4.2", offlineSince: "12:31", lastGuard: "11:58", battery: "64% at last report", connection: "Wi-Fi", latest: "1.4.2 (latest)" },
  { id: "DEV-B-TWC-01", society: "[Society B]", gate: "Tower C lobby - Tablet 1", status: "Offline", lastSync: "2 h 5 min ago", waiting: 0, app: "1.4.2", offlineSince: "11:38", lastGuard: "09:20", battery: "41% at last report", connection: "Wi-Fi", latest: "1.4.2 (latest)" },
  { id: "DEV-A-MAIN-01", society: "[Society A]", gate: "Main Gate - Tablet 1", status: "Online", lastSync: "1 min ago", waiting: 0, app: "1.4.2", offlineSince: "-", lastGuard: "Ramesh Yadav signed in", battery: "88%", connection: "Wi-Fi", latest: "1.4.2 (latest)" },
  { id: "DEV-A-MAIN-02", society: "[Society A]", gate: "Main Gate - Tablet 2", status: "Online", lastSync: "3 min ago", waiting: 0, app: "1.3.8", old: true, offlineSince: "-", lastGuard: "No one signed in", battery: "76%", connection: "Wi-Fi", latest: "1.4.2 (latest)" },
  { id: "DEV-D-DOCK-01", society: "[Commercial park D]", gate: "Dock Gate - Tablet 1", status: "Online", lastSync: "Just now", waiting: 0, app: "1.4.2", offlineSince: "-", lastGuard: "Signed in", battery: "92%", connection: "Ethernet", latest: "1.4.2 (latest)" },
];

export default function DevicesSync() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(tablets[0]);
  const [msg, setMsg] = useState("");

  let list = tablets.filter(t => {
    if (filter === "Offline" && t.status !== "Offline") return false;
    if (filter === "Old" && !t.old) return false;
    return (t.society + t.gate).toLowerCase().includes(search.toLowerCase());
  });

  const copyId = async () => {
    await navigator.clipboard.writeText(selected.id);
    setMsg("Device ID copied: " + selected.id);
  };

  return (
    <div className="c04-page">
      <div className="c04-top">
        <input className="c04-search" placeholder="Search by society or gate" value={search} onChange={e => setSearch(e.target.value)} />
        <span>Updated 1 min ago</span>
      </div>

      <h1>Devices and sync</h1>
      <p className="c04-sub">Gate tablets in every society. You see device health only; gate records stay inside each society's workspace.</p>

      <div className="c04-cards">
        <div className="c04-card"><span>Tablets online</span><b>31 <small>of 33</small></b></div>
        <div className="c04-card red"><span>Offline over 1 hour</span><b>2</b></div>
        <div className="c04-card"><span>Entries waiting to sync</span><b>14</b></div>
        <div className="c04-card amber"><span>On an old app version</span><b>3</b></div>
      </div>

      <div className="c04-layout">
        <div className="c04-main">
          <div className="c04-filters">
            <button className={filter==="All"?"active":""} onClick={()=>setFilter("All")}>All · 33</button>
            <button className={filter==="Offline"?"active":""} onClick={()=>setFilter("Offline")}>Offline · 2</button>
            <button className={filter==="Old"?"active":""} onClick={()=>setFilter("Old")}>Old version · 3</button>
          </div>

          {list.length === 0 ? (
            <div className="c04-empty">No tablets found for "{search}". Try another society or gate name.</div>
          ) : (
            <table className="c04-table">
              <thead><tr><th>Tablet</th><th>Status</th><th>Last sync</th><th>Waiting</th><th>App</th></tr></thead>
              <tbody>
                {list.map(t => (
                  <tr key={t.id} onClick={()=>{setSelected(t); setMsg("");}} className={selected.id===t.id?"sel":""}>
                    <td><b>{t.society}</b><br/><small>{t.gate}</small></td>
                    <td><span className={t.status==="Offline"?"pill-red":"pill-green"}>{t.status}</span></td>
                    <td>{t.lastSync}</td><td>{t.waiting}</td>
                    <td>{t.old ? <span className="old">{t.app} · update</span> : t.app}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <p className="c04-showing">Showing {list.length} of 33 · offline tablets first</p>
        </div>

        <div className="c04-detail">
          {selected.status === "Offline" && <p className="c04-offline">Offline since {selected.offlineSince}</p>}
          <h3>{selected.gate}</h3>
          <p className="c04-soc">{selected.society}</p>
          <div className="c04-row"><span>Waiting to sync</span><b>{selected.waiting} entries, stored on the tablet</b></div>
          <div className="c04-row"><span>Last guard sign-in</span><b>{selected.lastGuard}</b></div>
          <div className="c04-row"><span>Battery</span><b>{selected.battery}</b></div>
          <div className="c04-row"><span>Connection</span><b>{selected.connection}</b></div>
          <div className="c04-row"><span>App version</span><b>{selected.app} {selected.old ? "(update available)" : ""}</b></div>
          <p className="c04-note">The gate keeps working offline. Entries sync when the tablet reconnects.</p>
          <button className="c04-notify" onClick={()=>setMsg(`Alert sent to ${selected.society} admin about ${selected.gate}`)}>Notify society admin</button>
          <button className="c04-copy" onClick={copyId}>Copy device ID</button>
          {msg && <p className="c04-msg">{msg}</p>}
        </div>
      </div>
    </div>
  );
}