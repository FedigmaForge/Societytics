
import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import "./StaffAndGuards.css";

const gateOptions = [
  "Main Gate",
  "Service Gate",
  "Tower C lobby",
];

const emptyForm = {
  name: "",
  phone: "",
  role: "Security guard",
  gate: "Main Gate",
  shift: "Morning",
};

const shiftTimes = {
  Morning: "06:00–14:00",
  Evening: "14:00–22:00",
  Night: "22:00–06:00",
  General: "09:00–18:00",
};

export default function StaffAndGuards() {
  const { staff, setStaff } = useOutletContext();

  const [filter, setFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(
    staff[0]?.id || null
  );
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const selectedStaff = staff.find(
    (person) => person.id === selectedId
  );

  // FILTER STAFF
  const filteredStaff = staff.filter((person) => {
    if (filter === "Guards") {
      return person.role === "Security guard";
    }

    if (filter === "Facility team") {
      return person.role !== "Security guard";
    }

    if (filter === "On shift now") {
      return person.status === "On shift";
    }

    return true;
  });

  // FILTER COUNTS
  const filters = [
    {
      name: "All",
      count: staff.length,
    },
    {
      name: "Guards",
      count: staff.filter(
        (person) => person.role === "Security guard"
      ).length,
    },
    {
      name: "Facility team",
      count: staff.filter(
        (person) => person.role !== "Security guard"
      ).length,
    },
    {
      name: "On shift now",
      count: staff.filter(
        (person) => person.status === "On shift"
      ).length,
    },
  ];

  // UPDATE STAFF DETAILS
  const updateStaff = (id, changes) => {
    setStaff((previous) =>
      previous.map((person) =>
        person.id === id
          ? { ...person, ...changes }
          : person
      )
    );
  };

  // GATE SELECTION
  const handleGateChange = (gate) => {
    const currentGates =
      selectedStaff.gates || [selectedStaff.gate];

    const updatedGates = currentGates.includes(gate)
      ? currentGates.filter((item) => item !== gate)
      : [...currentGates, gate];

    updateStaff(selectedStaff.id, {
      gates: updatedGates,
    });
  };

  // PAUSE OR RESUME ACCESS
  const handleAccess = () => {
    const isPaused =
      selectedStaff.status === "Access paused";

    const confirmed = window.confirm(
      isPaused
        ? "Do you want to resume access?"
        : "Do you want to pause access?"
    );

    if (!confirmed) return;

    updateStaff(selectedStaff.id, {
      status: isPaused ? "Off duty" : "Access paused",
    });
  };

  // RESET PIN - FRONTEND DEMO
  const handleResetPin = () => {
    const confirmed = window.confirm(
      `Reset PIN for ${selectedStaff.name}?`
    );

    if (confirmed) {
      alert(
        "PIN reset requires backend and SMS integration."
      );
    }
  };

  // ADD NEW STAFF
  const handleAddStaff = (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      alert("Please enter staff name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      alert("Please enter a valid mobile number.");
      return;
    }

    const newStaff = {
      id: `${form.role === "Security guard" ? "G" : "F"}-${Date.now()}`,
      name: form.name.trim(),
      phone: form.phone,
      role: form.role,
      gate: form.gate,
      gates: [form.gate],
      shift: form.shift,
      time: shiftTimes[form.shift],
      status: "Off duty",
      signIn: "Not signed in today",
    };

    setStaff((previous) => [...previous, newStaff]);
    setSelectedId(newStaff.id);
    setFilter("All");
    setForm(emptyForm);
    setShowAddForm(false);
  };

  // GET NAME INITIALS
  const getInitials = (name) => {
    return name
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <div className="staff-page">

      {/* PAGE HEADER */}
      <div className="staff-header">
        <div>
          <h1>Staff and guards</h1>
          <p>
            People employed by the society. Guards sign
            in to gate tablets with their ID and PIN.
          </p>
        </div>

        <button
          className="staff-add-btn"
          onClick={() => setShowAddForm(true)}
        >
          + Add staff
        </button>
      </div>

      {/* FILTER BUTTONS */}
      <div className="staff-filters">
        {filters.map((item) => (
          <button
            key={item.name}
            className={`staff-filter-btn ${
              filter === item.name ? "active" : ""
            }`}
            onClick={() => setFilter(item.name)}
          >
            {item.name} · {item.count}
          </button>
        ))}
      </div>

      <div className="staff-content">

        {/* STAFF TABLE */}
        <div className="staff-table-card">
          <div className="staff-table-scroll">
            <table className="staff-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Gate or area</th>
                  <th>Shift</th>
                  <th>Now</th>
                </tr>
              </thead>

              <tbody>
                {filteredStaff.map((person) => (
                  <tr
                    key={person.id}
                    tabIndex={0}
                    className={
                      selectedId === person.id
                        ? "staff-selected-row"
                        : ""
                    }
                    onClick={() =>
                      setSelectedId(person.id)
                    }
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" ||
                        event.key === " "
                      ) {
                        event.preventDefault();
                        setSelectedId(person.id);
                      }
                    }}
                  >
                    <td>
                      <strong>{person.name}</strong>
                      <small>{person.id}</small>
                    </td>

                    <td>{person.role}</td>

                    <td>{person.gate}</td>

                    <td>
                      {person.shift}
                      <small>
                        {person.time ||
                          shiftTimes[person.shift]}
                      </small>
                    </td>

                    <td>
                      <span
                        className={`staff-status ${
                          person.status === "On shift"
                            ? "on-shift"
                            : person.status ===
                              "Access paused"
                            ? "paused"
                            : "off-duty"
                        }`}
                      >
                        {person.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {filteredStaff.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="staff-empty"
                    >
                      {staff.length === 0
                        ? "No staff yet. Add your first staff member."
                        : "No staff found."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="staff-table-footer">
            Showing {filteredStaff.length} of {staff.length}
          </div>
        </div>

        {/* RIGHT SIDE DETAILS PANEL */}
        {selectedStaff && (
          <div className="staff-details-card">

            <div className="staff-profile">
              <div className="staff-avatar">
                {getInitials(selectedStaff.name)}
              </div>

              <div>
                <h3>{selectedStaff.name}</h3>

                <p>
                  {selectedStaff.role} · {selectedStaff.id}
                </p>

                {selectedStaff.phone && (
                  <p>
                    +91 •••••••
                    {selectedStaff.phone.slice(-3)}
                  </p>
                )}
              </div>
            </div>

            {/* GATE ACCESS */}
            {selectedStaff.role === "Security guard" && (
              <div className="staff-gate-section">
                <h4>Can sign in at</h4>

                {gateOptions.map((gate) => (
                  <label
                    className="staff-checkbox"
                    key={gate}
                  >
                    <input
                      type="checkbox"
                      checked={(
                        selectedStaff.gates ||
                        [selectedStaff.gate]
                      ).includes(gate)}
                      onChange={() =>
                        handleGateChange(gate)
                      }
                    />

                    {gate}
                  </label>
                ))}
              </div>
            )}

            {/* SHIFT DETAILS */}
            <div className="staff-shift-section">
              <h4>Shift</h4>

              <p>
                {selectedStaff.shift},{" "}
                {selectedStaff.time ||
                  shiftTimes[selectedStaff.shift]}
              </p>

              <small>
                {selectedStaff.signIn ||
                  "No sign-in information available"}
              </small>
            </div>

            <hr />

            {/* RESET PIN */}
            {selectedStaff.role === "Security guard" && (
              <>
                <button
                  className="staff-reset-btn"
                  onClick={handleResetPin}
                >
                  Reset PIN
                </button>

                <p className="staff-pin-info">
                  A new PIN goes to the guard by SMS.
                  The old PIN stops working on each
                  tablet at its next sync.
                </p>
              </>
            )}

            {/* PAUSE OR RESUME */}
            <button
              className={`staff-access-btn ${
                selectedStaff.status === "Access paused"
                  ? "resume"
                  : ""
              }`}
              onClick={handleAccess}
            >
              {selectedStaff.status === "Access paused"
                ? "Resume access"
                : "Pause access"}
            </button>
          </div>
        )}
      </div>

      {/* ADD STAFF FORM */}
      {showAddForm && (
        <div className="staff-modal-overlay">
          <div
            className="staff-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-staff-title"
          >
            <div className="staff-modal-header">
              <h2 id="add-staff-title">Add staff</h2>

              <button
                type="button"
                aria-label="Close form"
                onClick={() => setShowAddForm(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddStaff}>

              <label>Full name</label>
              <input
                type="text"
                placeholder="Enter full name"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                required
              />

              <label>Mobile number</label>
              <input
                type="tel"
                placeholder="Enter 10 digit mobile number"
                maxLength={10}
                value={form.phone}
                onChange={(e) =>
                  setForm({
                    ...form,
                    phone: e.target.value.replace(
                      /\D/g,
                      ""
                    ),
                  })
                }
                required
              />

              <label>Role</label>
              <select
                value={form.role}
                onChange={(e) =>
                  setForm({
                    ...form,
                    role: e.target.value,
                  })
                }
              >
                <option>Security guard</option>
                <option>Facility manager</option>
                <option>Facility staff</option>
              </select>

              <label>Gate or area</label>
              <select
                value={form.gate}
                onChange={(e) =>
                  setForm({
                    ...form,
                    gate: e.target.value,
                  })
                }
              >
                <option>Main Gate</option>
                <option>Service Gate</option>
                <option>Tower C lobby</option>
                <option>All areas</option>
                <option>Plumbing</option>
              </select>

              <label>Shift</label>
              <select
                value={form.shift}
                onChange={(e) =>
                  setForm({
                    ...form,
                    shift: e.target.value,
                  })
                }
              >
                <option>Morning</option>
                <option>Evening</option>
                <option>Night</option>
                <option>General</option>
              </select>

              <div className="staff-form-actions">
                <button
                  type="button"
                  className="staff-cancel-btn"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="staff-add-btn"
                >
                  Add staff
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
