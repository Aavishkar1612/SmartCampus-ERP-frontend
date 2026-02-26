import "./StudentProfile.css";

export default function StudentProfile() {
  const student = {
    name: "Aarav Patil",
    roll: "23",
    class: "10-A",
    parent: "Mr. Patil",
    contact: "9876543210",
    admissionId: "ADM-2023-041",
    status: "Active",
  };

  return (
    <div className="student-profile-container">

      {/* ===== Page Title ===== */}
      <h2 className="profile-page-title">Student Profile</h2>

      <div className="profile-grid">

        {/* ===== Student Info Card ===== */}
        <div className="profile-card">
          <SectionTitle title="Student Information" />

          <ProfileRow icon="🧑‍🎓" label="Student Name" value={student.name} />
          <ProfileRow icon="🆔" label="Admission ID" value={student.admissionId} />
          <ProfileRow icon="📘" label="Class & Section" value={student.class} />
          <ProfileRow icon="🔢" label="Roll Number" value={student.roll} />
          <ProfileRow
            icon="🟢"
            label="Status"
            value={student.status}
            highlight
          />
        </div>

        {/* ===== Parent Info Card ===== */}
        <div className="profile-card">
          <SectionTitle title="Parent Information" />

          <ProfileRow icon="👨‍👩‍👦" label="Parent Name" value={student.parent} />
          <ProfileRow icon="📞" label="Contact Number" value={student.contact} />
          <ProfileRow icon="🏫" label="Academic Year" value="2025 - 2026" />
          <ProfileRow icon="📍" label="Campus" value="Main Branch" />
        </div>
      </div>
    </div>
  );
}

/* ===== Reusable Components ===== */

function SectionTitle({ title }) {
  return <h3 className="section-title">{title}</h3>;
}

function ProfileRow({ icon, label, value, highlight }) {
  return (
    <div className="profile-row">
      <div className="profile-left">
        <span className="profile-icon">{icon}</span>
        <span className="profile-label">{label}</span>
      </div>
      <span className={`profile-value ${highlight ? "highlight" : ""}`}>
        {value}
      </span>
    </div>
  );
}