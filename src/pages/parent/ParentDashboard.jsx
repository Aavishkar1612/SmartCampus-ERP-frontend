import { getStudentId } from "../../utils/auth";
import "./ParentDashboard.css";

export default function ParentDashboard() {
  const studentId = getStudentId();

  const students = {
    STU101: {
      basic: {
        name: "Raj Shinde",
        class: "10th A",
        roll: 40,
        status: "Active",
      },
      academic: {
        section: "A",
        academicYear: "2025-26",
        medium: "English",
      },
      parent: {
        father: "Amit Shinde",
        mother: "Vasanti Shinde",
        contact: "+91 98765 43210",
      },
      school: {
        admissionNo: "ADM2021-0456",
        house: "Blue",
      },
    },
  };

  const student = students[studentId];

  if (!student) {
    return (
      <div className="dashboard-error">
        Student record not found
      </div>
    );
  }

  return (
    <div className="parent-dashboard">

      <h1 className="dashboard-title">Parent Dashboard</h1>

      <Section title="Student Information">
        <Grid>
          <InfoRow icon="👨‍🎓" label="Student Name" value={student.basic.name} />
          <InfoRow icon="🏫" label="Class" value={student.basic.class} />
          <InfoRow icon="🆔" label="Roll No" value={student.basic.roll} />
          <InfoRow icon="✅" label="Status" value={student.basic.status} />
        </Grid>
      </Section>

      <Section title="Academic Details">
        <Grid>
          <InfoRow icon="📚" label="Section" value={student.academic.section} />
          <InfoRow icon="📅" label="Academic Year" value={student.academic.academicYear} />
          <InfoRow icon="🌐" label="Medium" value={student.academic.medium} />
          <InfoRow icon="🏠" label="House" value={student.school.house} />
        </Grid>
      </Section>

      <Section title="Parent Information">
        <Grid>
          <InfoRow icon="👨" label="Father's Name" value={student.parent.father} />
          <InfoRow icon="👩" label="Mother's Name" value={student.parent.mother} />
          <InfoRow icon="📞" label="Contact No" value={student.parent.contact} />
          <InfoRow icon="📄" label="Admission No" value={student.school.admissionNo} />
        </Grid>
      </Section>

    </div>
  );
}

/* ===== Reusable Components ===== */

function Section({ title, children }) {
  return (
    <div className="dashboard-section">
      <h2 className="section-title">{title}</h2>
      <div className="section-card">
        {children}
      </div>
    </div>
  );
}

function Grid({ children }) {
  return <div className="info-grid">{children}</div>;
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="info-row">
      <div className="info-left">
        <span className="info-icon">{icon}</span>
        <span className="info-label">{label}</span>
      </div>
      <span className="info-value">{value}</span>
    </div>
  );
}