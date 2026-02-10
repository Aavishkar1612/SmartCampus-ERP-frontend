import { getStudentId } from "../../utils/auth";

export default function ParentDashboard() {
  const studentId = getStudentId();

  // Mock ERP-style data (API-ready)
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
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-red-400 text-sm">
        Student record not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 px-10 py-8">

      {/* Page Title */}
      <h1 className="text-2xl font-semibold text-center mb-10 tracking-wide">
        Parent Dashboard
      </h1>

      {/* ===== STUDENT BASIC INFO ===== */}
      <Section title="Student Information">
        <Grid>
          <InfoRow icon="👨‍🎓" label="Student Name" value={student.basic.name} />
          <InfoRow icon="🏫" label="Class" value={student.basic.class} />
          <InfoRow icon="🆔" label="Roll No" value={student.basic.roll} />
          <InfoRow icon="✅" label="Status" value={student.basic.status} />
        </Grid>
      </Section>

      {/* ===== ACADEMIC DETAILS ===== */}
      <Section title="Academic Details">
        <Grid>
          <InfoRow icon="📚" label="Section" value={student.academic.section} />
          <InfoRow
            icon="📅"
            label="Academic Year"
            value={student.academic.academicYear}
          />
          <InfoRow icon="🌐" label="Medium" value={student.academic.medium} />
          <InfoRow icon="🏠" label="House" value={student.school.house} />
        </Grid>
      </Section>

      {/* ===== PARENT DETAILS ===== */}
      <Section title="Parent Information">
        <Grid>
          <InfoRow
            icon="👨"
            label="Father's Name"
            value={student.parent.father}
          />
          <InfoRow
            icon="👩"
            label="Mother's Name"
            value={student.parent.mother}
          />
          <InfoRow
            icon="📞"
            label="Contact No"
            value={student.parent.contact}
          />
          <InfoRow
            icon="📄"
            label="Admission No"
            value={student.school.admissionNo}
          />
        </Grid>
      </Section>
    </div>
  );
}

/* ================== SMALL ERP COMPONENTS ================== */

function Section({ title, children }) {
  return (
    <div className="mb-10">
      <h2 className="text-sm uppercase tracking-widest text-gray-400 mb-4">
        {title}
      </h2>
      {children}
    </div>
  );
}

function Grid({ children }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
      {children}
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between bg-slate-800 px-4 py-2 rounded border border-slate-700 text-sm">
      <div className="flex items-center gap-2 text-gray-400">
        <span>{icon}</span>
        <span>{label}</span>
      </div>
      <span className="text-gray-100 font-medium truncate">
        {value}
      </span>
    </div>
  );
}
