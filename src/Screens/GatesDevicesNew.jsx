import React, { useState, useEffect } from "react";
import "./GatesDevicesNew.css";

export default function GatesDevicesNew() {
  const [code, setCode] = useState("482 913");
  const [seconds, setSeconds] = useState(541); // 9:01
  const [expanded, setExpanded] = useState(true);
  const [showAddGate, setShowAddGate] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setSeconds(s => s > 0 ? s - 1 : 0), 1000);
    return () => clearInterval(t);
  }, []);

  const getNewCode = () => {
    const n = Math.floor(100000 + Math.random() * 900000).toString();
    setCode(n.slice(0, 3) + " " + n.slice(3));
    setSeconds(600);
  };

  const mm = Math.floor(seconds / 60);
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="m42-page">
      <div className="m42-head">
        <div>
          <h1>Gates and devices</h1>
          <p>Each gate's tablets and barrier hardware. Guards can only sign in at the gates assigned to them.</p>
        </div>
        <button className="m42-add-gate" onClick={() => setShowAddGate(true)}>+ Add gate</button>
      </div>

      <div className="m42-layout">
        {/* LEFT - GATES */}
        <div className="m42-left">
          {/* MAIN GATE - EXPANDED */}
          <div className="m42-gate-card open">
            <div className="m42-gate-top" onClick={() => setExpanded(!expanded)}>
              <div>
                <h3>Main Gate <span className="m42-tag">Vehicles and people</span> <span className="m42-tag light">5 guards assigned</span></h3>
              </div>
              <button className="m42-edit">Edit gate</button>
            </div>

            {expanded && (
              <>
                <table className="m42-table">
                  <thead><tr><th>Device</th><th>Name</th><th>Status</th><th>Detail</th></tr></thead>
                  <tbody>
                    <tr><td>Guard tablet</td><td>Tablet 1</td><td><span className="m42-pill green">Online</span></td><td>Last sync 2 min ago • Ramesh Yadav signed in</td></tr>
                    <tr><td>Guard tablet</td><td>Tablet 2 (backup)</td><td><span className="m42-pill green">Online</span></td><td>Last sync 4 min ago • no one signed in</td></tr>
                    <tr><td>Boom barrier</td><td>Entry lane</td><td><span className="m42-pill green">Connected</span></td><td>Opens on a resident vehicle match or a guard tap</td></tr>
                    <tr><td>ANPR camera</td><td>Entry lane</td><td><span className="m42-pill green">Connected</span></td><td>Reads number plates and checks household vehicles</td></tr>
                    <tr><td>FASTag reader</td><td>Entry lane</td><td><span className="m42-pill amber">Not set up</span></td><td><button className="m42-setup">Set up</button></td></tr>
                  </tbody>
                </table>
                <p className="m42-note">ⓘ If the internet drops, tablets keep working offline and sync when it's back.</p>
              </>
            )}
          </div>

          {/* SERVICE GATE - COLLAPSED */}
          <div className="m42-gate-card closed">
            <div className="m42-gate-row">
              <h3>Service Gate <span className="m42-tag">People only</span> <span className="m42-tag light">1 tablet • 2 guards</span></h3>
              <span className="m42-warn">⚠ Tablet offline for 1 hr 12 min</span>
            </div>
          </div>

          {/* TOWER C - COLLAPSED */}
          <div className="m42-gate-card closed">
            <div className="m42-gate-row">
              <h3>Tower C lobby <span className="m42-tag">People only</span> <span className="m42-tag light">1 tablet • 2 guards</span></h3>
              <span className="m42-ok">All devices online</span>
            </div>
          </div>
        </div>

        {/* RIGHT - ADD TABLET PANEL */}
        <div className="m42-right">
          <h3>Add a tablet to Main Gate</h3>
          <ol className="m42-steps">
            <li>Install the [Product Name] Gate app on the tablet.</li>
            <li>Open it and enter this pairing code:</li>
          </ol>
          <div className="m42-code-box">
            <div className="m42-code">{code}</div>
            <p>Expires in {mm}:{ss} • works once</p>
          </div>
          <p className="m42-small">The tablet then shows up in the list. Only guards assigned to this gate can sign in on it.</p>
          <button className="m42-new-code" onClick={getNewCode}>Get a new code</button>

          <div className="m42-lost">
            <b>Lost or stolen tablet?</b>
            <p>Remove it from its gate. It is signed out at once, and its offline data is wiped the next time it connects.</p>
          </div>
        </div>
      </div>

      {showAddGate && (
        <div className="m42-modal-bg">
          <div className="m42-modal">
            <h3>Add gate</h3>
            <label>Gate name</label><input placeholder="e.g. Back Gate" />
            <label>Type</label>
            <select><option>Vehicles and people</option><option>People only</option></select>
            <div className="m42-modal-btns">
              <button className="cancel" onClick={() => setShowAddGate(false)}>Cancel</button>
              <button className="save">Add gate</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}