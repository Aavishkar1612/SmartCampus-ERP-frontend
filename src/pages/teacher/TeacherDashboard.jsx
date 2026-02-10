import React from "react";
import { useNavigate } from "react-router-dom";

const TeacherDashboard = () => {
  const navigate = useNavigate();

  const goTo = (path, label) => {
    // if route exists → navigate
    navigate(path);

    // optional safety (remove later)
    console.log(`${label} clicked`);
  };

  return (
    <div style={styles.container}>

      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.heading}>👩‍🏫 Teacher Dashboard</h1>
        <p style={styles.subheading}>
          Your daily academic overview
        </p>
      </div>

      {/* STATS */}
      <div style={styles.cardContainer}>
        <StatCard title="Total Students" value="120" color="#2563eb" />
        <StatCard title="Today’s Attendance" value="92%" color="#16a34a" />
        <StatCard title="Pending Assignments" value="8" color="#dc2626" />
      </div>

      {/* QUICK ACTIONS */}
      <div style={styles.actionBox}>
        <h3 style={styles.sectionTitle}>Quick Actions</h3>

        <div style={styles.actions}>
          <ActionButton
            label="Mark Attendance"
            color="#2563eb"
            onClick={() => goTo("/teacher/attendance", "Attendance")}
          />

          <ActionButton
            label="Upload Assignment"
            color="#7c3aed"
            onClick={() => goTo("/teacher/assignments", "Assignment")}
          />

          <ActionButton
            label="View Timetable"
            color="#0f766e"
            onClick={() => goTo("/teacher/timetable", "Timetable")}
          />
        </div>
      </div>
    </div>
  );
};

/* ---------------- COMPONENTS ---------------- */

const StatCard = ({ title, value, color }) => (
  <div
    style={{
      ...styles.card,
      borderLeft: `6px solid ${color}`,
    }}
    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
  >
    <p style={styles.cardTitle}>{title}</p>
    <h2 style={{ ...styles.number, color }}>{value}</h2>
  </div>
);

const ActionButton = ({ label, onClick, color }) => (
  <button
    onClick={onClick}
    style={{ ...styles.button, backgroundColor: color }}
    onMouseDown={(e) =>
      (e.currentTarget.style.transform = "scale(0.97)")
    }
    onMouseUp={(e) =>
      (e.currentTarget.style.transform = "scale(1)")
    }
  >
    {label}
  </button>
);

/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    padding: "32px",
    minHeight: "100vh",
    backgroundColor: "#f1f5f9",
    fontFamily: "Inter, system-ui, sans-serif",
  },

  header: {
    marginBottom: "30px",
  },

  heading: {
    fontSize: "30px",
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: "4px",
  },

  subheading: {
    fontSize: "14px",
    color: "#64748b",
  },

  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px",
    marginBottom: "32px",
  },

  card: {
    backgroundColor: "#ffffff",
    padding: "22px",
    borderRadius: "14px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.05)",
    transition: "all 0.25s ease",
  },

  cardTitle: {
    fontSize: "13px",
    fontWeight: "700",
    color: "#475569",
    textTransform: "uppercase",
    letterSpacing: "0.6px",
  },

  number: {
    fontSize: "34px",
    fontWeight: "900",
    marginTop: "10px",
  },

  actionBox: {
    backgroundColor: "#ffffff",
    padding: "24px",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
  },

  sectionTitle: {
    fontSize: "16px",
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: "16px",
  },

  actions: {
    display: "flex",
    flexWrap: "wrap",
    gap: "14px",
  },

  button: {
    padding: "12px 20px",
    borderRadius: "10px",
    border: "none",
    color: "white",
    fontSize: "14px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "transform 0.15s ease, box-shadow 0.2s ease",
    boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
  },
};

export default TeacherDashboard;
