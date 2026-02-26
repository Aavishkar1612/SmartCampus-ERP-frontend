import { useState, useMemo } from "react";
import { Pencil, Trash2, IndianRupee } from "lucide-react";
import "./Fees.css";

export default function Fees() {
  const [search, setSearch] = useState("");

  const fees = [
    { class: "Class 1", tuition: 15000, exam: 2000, transport: 3000 },
    { class: "Class 2", tuition: 17000, exam: 2000, transport: 3000 },
    { class: "Class 3", tuition: 19000, exam: 2500, transport: 3500 },
  ];

  // Currency formatter
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  // Filtered list
  const filteredFees = useMemo(() => {
    return fees.filter((f) =>
      f.class.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  // Total revenue
  const totalRevenue = useMemo(() => {
    return fees.reduce(
      (sum, f) => sum + f.tuition + f.exam + f.transport,
      0
    );
  }, []);

  // Highest fee
  const highestFee = useMemo(() => {
    return Math.max(
      ...fees.map((f) => f.tuition + f.exam + f.transport)
    );
  }, []);

  return (
    <div className="fees-container">
      <h1 className="page-title">Fees Management</h1>

      {/* Stats */}
      <div className="stats-grid">
        <StatCard title="Total Classes" value={fees.length} />
        <StatCard title="Total Revenue" value={formatCurrency(totalRevenue)} />
        <StatCard title="Highest Fee" value={formatCurrency(highestFee)} />
      </div>

      {/* Search */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search class..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Fee Cards */}
      <div className="card-grid">
        {filteredFees.length === 0 ? (
          <p className="no-data">No classes found.</p>
        ) : (
          filteredFees.map((f) => {
            const total = f.tuition + f.exam + f.transport;

            return (
              <div key={f.class} className="fee-card">
                <div className="status-badge">Active</div>

                <h2>{f.class}</h2>

                <div className="fee-details">
                  <p>Tuition: {formatCurrency(f.tuition)}</p>
                  <p>Exam: {formatCurrency(f.exam)}</p>
                  <p>Transport: {formatCurrency(f.transport)}</p>
                </div>

                <div className="card-footer">
                  <span className="total-amount">
                    <IndianRupee size={16} />
                    {formatCurrency(total)}
                  </span>

                  <div className="action-buttons">
                    <button
                      className="edit-btn"
                      onClick={() => alert(`Edit ${f.class}`)}
                    >
                      <Pencil size={14} />
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => alert(`Delete ${f.class}`)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

/* Stat Card Component */
function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <p className="stat-title">{title}</p>
      <h2 className="stat-value">{value}</h2>
    </div>
  );
}