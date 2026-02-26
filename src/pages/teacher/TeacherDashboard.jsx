import React from "react";
import { useNavigate } from "react-router-dom";
import "./TeacherDashboard.css";

const TeacherDashboard = () => {
  const navigate = useNavigate();

  const goTo = (path) => {
    navigate(path);
  };

  return (
    <div className="teacher-dashboard">

      {/* HEADER */}
      <div className="dashboard-header">
        <h1>👩‍🏫 Teacher Dashboard</h1>
        <p>Your daily academic overview</p>
      </div>

      {/* STATS */}
      <div className="stats-container">
        <StatCard title="Total Students" value="120" type="primary" />
        <StatCard title="Today’s Attendance" value="92%" type="success" />
        <StatCard title="Pending Assignments" value="8" type="danger" />
      </div>

      {/* QUICK ACTIONS */}
      <div className="quick-actions">
        <h3>Quick Actions</h3>

        <div className="actions-grid">
          <ActionButton
            label="Mark Attendance"
            type="primary"
            onClick={() => goTo("/teacher/attendance")}
          />

          <ActionButton
            label="Upload Assignment"
            type="purple"
            onClick={() => goTo("/teacher/assignments")}
          />

          <ActionButton
            label="View Timetable"
            type="teal"
            onClick={() => goTo("/teacher/timetable")}
          />
        </div>
      </div>
    </div>
  );
};

/* ---------- COMPONENTS ---------- */

const StatCard = ({ title, value, type }) => {
  return (
    <div className={`stat-card ${type}`}>
      <p className="stat-title">{title}</p>
      <h2 className="stat-value">{value}</h2>
    </div>
  );
};

const ActionButton = ({ label, onClick, type }) => {
  return (
    <button className={`action-btn ${type}`} onClick={onClick}>
      {label}
    </button>
  );
};

export default TeacherDashboard;