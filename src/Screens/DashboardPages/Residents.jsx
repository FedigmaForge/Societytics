
import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import "./Residents.css";

const filters = [
  "All",
  "Owners",
  "Tenants",
  "Not on the app",
  "Needs verification",
];

const emptyForm = {
  name: "",
  phone: "",
  unit: "",
  role: "Owner",
};

const pageSize = 5;

export default function Residents() {
  const { residents, setResidents } = useOutletContext();

  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [reason, setReason] = useState("");

  const selectedResident = residents.find(
    (person) => person.id === selectedId
  );

  // PENDING VERIFICATION COUNT
  const pendingCount = residents.filter(
    (person) => person.verified === "Pending"
  ).length;

  // FILTER RESIDENTS
  const filteredResidents = residents.filter((person) => {
    switch (filter) {
      case "Owners":
        return person.role?.startsWith("Owner");

      case "Tenants":
        return person.role === "Tenant";

      case "Not on the app":
        return person.app !== "Active";

      case "Needs verification":
        return person.verified === "Pending";

      default:
        return true;
    }
  });

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredResidents.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * pageSize;

  const visibleResidents = filteredResidents.slice(
    startIndex,
    startIndex + pageSize
  );

  const changeFilter = (value) => {
    setFilter(value);
    setPage(1);
  };

  // MASK MOBILE NUMBER
  const maskPhone = (phone) => {
    if (!phone) return "—";

    return `+91 •••••••${String(phone).slice(-3)}`;
  };

  // UPDATE RESIDENT
  const updateResident = (id, changes) => {
    setResidents((previous) =>
      previous.map((person) =>
        person.id === id
          ? { ...person, ...changes }
          : person
      )
    );
  };

  // OPEN DETAILS OR VERIFICATION
  const openModal = (type, person) => {
    setSelectedId(person.id);
    setReason("");
    setModal(type);
  };

  // CLOSE MODAL
  const closeModal = () => {
    setModal(null);
    setSelectedId(null);
    setReason("");
  };

  // INVITE NEW RESIDENT
  const handleInvite = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.unit.trim()) {
      alert("Please enter name and unit number.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      alert("Please enter a valid mobile number.");
      return;
    }

    const newResident = {
      id: `R-${Date.now()}`,
      name: form.name.trim(),
      phone: form.phone,
      unit: form.unit.trim().toUpperCase(),
      role: form.role,
      app: "Invited",
      verified:
        form.role.startsWith("Owner") ||
        form.role === "Tenant"
          ? "Pending"
          : "—",
    };

    setResidents((previous) => [
      newResident,
      ...previous,
    ]);

    setForm(emptyForm);
    changeFilter("All");
    closeModal();

    alert("Resident invitation recorded locally.");
  };

  // INVITE EXISTING RESIDENT
  const inviteExisting = (person) => {
    updateResident(person.id, {
      app: "Invited",
    });

    alert(`Invitation recorded for ${person.name}.`);
  };

  // RESEND INVITATION
  const resendInvite = (person) => {
    alert(
      `Resend invitation for ${person.name}. SMS integration is required.`
    );
  };

  // APPROVE OR REJECT VERIFICATION
  const handleVerification = (approved) => {
    if (!selectedResident) return;

    if (!approved && !reason.trim()) {
      alert("Please enter a rejection reason.");
      return;
    }

    updateResident(selectedResident.id, {
      verified: approved ? "Yes" : "Rejected",
      rejectionReason: approved ? "" : reason.trim(),
    });

    closeModal();
  };

  // MOVE OUT RESIDENT
  const handleMoveOut = () => {
    if (!selectedResident) return;

    const confirmed = window.confirm(
      `Mark ${selectedResident.name} as moved out?`
    );

    if (!confirmed) return;

    updateResident(selectedResident.id, {
      movedOut: true,
      app: "Inactive",
    });

    closeModal();
  };

  // EXPORT CSV
  const handleExport = () => {
    const escapeCSV = (value) => {
      let text = String(value ?? "");

      // Prevent spreadsheet formula injection
      if (/^[=+\-@\t\r]/.test(text)) {
        text = "'" + text;
      }

      return `"${text.replace(/"/g, '""')}"`;
    };

    const headers = [
      "Name",
      "Phone",
      "Unit",
      "Lives here as",
      "App status",
      "Verified",
    ];

    const rows = filteredResidents.map((person) => [
      person.name,
      maskPhone(person.phone),
      person.unit,
      person.role,
      person.app,
      person.verified,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(","))
      .join("\r\n");

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "residents.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  // ROW ACTION BUTTON
  const renderAction = (person) => {
    if (person.movedOut) {
      return (
        <button
          className="res-action-btn"
          onClick={() => openModal("view", person)}
        >
          View
        </button>
      );
    }

    if (person.verified === "Pending") {
      return (
        <button
          className="res-action-btn"
          onClick={() => openModal("verify", person)}
        >
          Verify
        </button>
      );
    }

    if (person.app === "Invited") {
      return (
        <button
          className="res-action-btn"
          onClick={() => resendInvite(person)}
        >
          Resend
        </button>
      );
    }

    if (person.app === "Not invited") {
      return (
        <button
          className="res-action-btn"
          onClick={() => inviteExisting(person)}
        >
          Invite
        </button>
      );
    }

    return (
      <button
        className="res-action-btn"
        onClick={() => openModal("view", person)}
      >
        View
      </button>
    );
  };

  return (
    <div className="res-page">

      {/* PAGE HEADER */}
      <div className="res-header">
        <div>
          <h1>Residents</h1>

          <p>
            Everyone living in or owning a unit.
            Verify owners before they can vote or see dues.
          </p>
        </div>

        <div className="res-header-buttons">
          <button
            className="res-export-btn"
            onClick={handleExport}
          >
            Export
          </button>

          <button
            className="res-primary-btn"
            onClick={() => {
              setForm(emptyForm);
              setModal("invite");
            }}
          >
            + Invite residents
          </button>
        </div>
      </div>

      {/* VERIFICATION BANNER */}
      {pendingCount > 0 && (
        <div className="res-verification-banner">
          <p>
            <strong>
              {pendingCount}{" "}
              {pendingCount === 1 ? "resident" : "residents"}
            </strong>
            {" "}
            {pendingCount === 1 ? "is" : "are"} waiting
            for owner or tenant verification.
          </p>

          <button
            onClick={() =>
              changeFilter("Needs verification")
            }
          >
            Review now
          </button>
        </div>
      )}

      {/* FILTER BUTTONS */}
      <div className="res-filters">
        {filters.map((item) => (
          <button
            key={item}
            className={`res-filter-btn ${
              filter === item ? "active" : ""
            }`}
            onClick={() => changeFilter(item)}
          >
            {item === "All"
              ? `All · ${residents.length}`
              : item}
          </button>
        ))}
      </div>

      {/* RESIDENTS TABLE */}
      <div className="res-table-card">
        <div className="res-table-scroll">
          <table className="res-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Unit</th>
                <th>Lives here as</th>
                <th>App</th>
                <th>Verified</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {visibleResidents.map((person) => (
                <tr key={person.id}>
                  <td>
                    <strong>{person.name}</strong>
                    <small>
                      {maskPhone(person.phone)}
                    </small>
                  </td>

                  <td>{person.unit}</td>

                  <td>{person.role}</td>

                  <td>
                    <span
                      className={`res-status ${
                        person.app === "Active"
                          ? "app-active"
                          : person.app === "Invited"
                          ? "app-invited"
                          : "app-inactive"
                      }`}
                    >
                      {person.app}
                    </span>
                  </td>

                  <td>
                    <span
                      className={
                        person.verified === "Pending"
                          ? "res-status verify-pending"
                          : person.verified === "Rejected"
                          ? "res-status verify-rejected"
                          : ""
                      }
                    >
                      {person.verified}
                    </span>
                  </td>

                  <td>{renderAction(person)}</td>
                </tr>
              ))}

              {visibleResidents.length === 0 && (
                <tr>
                  <td colSpan={6} className="res-empty">
                    No residents found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="res-table-footer">
          <span>
            {filteredResidents.length === 0
              ? "0"
              : `${startIndex + 1}–${Math.min(
                  startIndex + pageSize,
                  filteredResidents.length
                )}`}
            {" "}of {filteredResidents.length}
          </span>

          <div className="res-pagination">
            <button
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
            >
              ‹
            </button>

            <button
              aria-label="Next page"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {modal && (
        <div className="res-modal-overlay">
          <div
            className="res-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="res-modal-title"
          >
            <div className="res-modal-header">
              <h2 id="res-modal-title">
                {modal === "invite"
                  ? "Invite resident"
                  : modal === "verify"
                  ? "Verify resident"
                  : "Resident details"}
              </h2>

              <button
                aria-label="Close"
                onClick={closeModal}
              >
                ×
              </button>
            </div>

            {/* INVITE FORM */}
            {modal === "invite" && (
              <form onSubmit={handleInvite}>

                <label>Full name</label>
                <input
                  type="text"
                  placeholder="Enter resident name"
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
                  placeholder="Enter mobile number"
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

                <label>Unit number</label>
                <input
                  type="text"
                  placeholder="Example: B-1204"
                  value={form.unit}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      unit: e.target.value,
                    })
                  }
                  required
                />

                <label>Lives here as</label>
                <select
                  value={form.role}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      role: e.target.value,
                    })
                  }
                >
                  <option>Owner</option>
                  <option>Tenant</option>
                  <option>Family</option>
                  <option>Owner (lives elsewhere)</option>
                </select>

                <div className="res-modal-actions">
                  <button
                    type="button"
                    className="res-export-btn"
                    onClick={closeModal}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="res-primary-btn"
                  >
                    Send invite
                  </button>
                </div>
              </form>
            )}

            {/* VERIFY AND VIEW DETAILS */}
            {selectedResident && modal !== "invite" && (
              <>
                <div className="res-person-details">
                  <h3>{selectedResident.name}</h3>

                  <p>
                    <strong>Phone:</strong>{" "}
                    {maskPhone(selectedResident.phone)}
                  </p>

                  <p>
                    <strong>Unit:</strong>{" "}
                    {selectedResident.unit}
                  </p>

                  <p>
                    <strong>Lives here as:</strong>{" "}
                    {selectedResident.role}
                  </p>

                  <p>
                    <strong>App status:</strong>{" "}
                    {selectedResident.app}
                  </p>

                  <p>
                    <strong>Verified:</strong>{" "}
                    {selectedResident.verified}
                  </p>

                  {selectedResident.movedOut && (
                    <p>Resident has moved out.</p>
                  )}

                  {selectedResident.rejectionReason && (
                    <p>
                      <strong>Rejection reason:</strong>{" "}
                      {selectedResident.rejectionReason}
                    </p>
                  )}
                </div>

                {modal === "verify" && (
                  <>
                    <label>Rejection reason</label>

                    <textarea
                      placeholder="Enter reason if rejecting"
                      value={reason}
                      onChange={(e) =>
                        setReason(e.target.value)
                      }
                    />

                    <div className="res-modal-actions">
                      <button
                        className="res-danger-btn"
                        onClick={() =>
                          handleVerification(false)
                        }
                      >
                        Reject
                      </button>

                      <button
                        className="res-primary-btn"
                        onClick={() =>
                          handleVerification(true)
                        }
                      >
                        Approve
                      </button>
                    </div>
                  </>
                )}

                {modal === "view" &&
                  !selectedResident.movedOut && (
                    <button
                      className="res-danger-btn"
                      onClick={handleMoveOut}
                    >
                      Move out
                    </button>
                  )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
