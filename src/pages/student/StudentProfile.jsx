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
    <div className="mt-16 ml-12 mr-12 max-w-5xl">
      
      {/* ===== Title ===== */}
      <h2 className="text-sm uppercase tracking-[0.35em] text-gray-500 text-center mb-12">
        Student Profile
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* ===== Student Info Card ===== */}
        <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 space-y-4">
          <SectionTitle title="Student Information" />

          <ProfileRow icon="🧑‍🎓" label="Student Name" value={student.name} />
          <ProfileRow icon="🆔" label="Admission ID" value={student.admissionId} />
          <ProfileRow icon="📘" label="Class & Section" value={student.class} />
          <ProfileRow icon="🔢" label="Roll Number" value={student.roll} />
          <ProfileRow
            icon="🟢"
            label="Status"
            value={student.status}
            valueColor="text-emerald-400"
          />
        </div>

        {/* ===== Parent Info Card ===== */}
        <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 space-y-4">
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

/* ================= Reusable Components ================= */

function SectionTitle({ title }) {
  return (
    <h3 className="text-xs uppercase tracking-widest text-gray-400 border-b border-slate-700 pb-2 mb-4">
      {title}
    </h3>
  );
}

function ProfileRow({ icon, label, value, valueColor = "text-gray-100" }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-800 pb-2 last:border-none">
      <div className="flex items-center gap-3 text-gray-400">
        <span className="text-base">{icon}</span>
        <span>{label}</span>
      </div>
      <span className={`font-medium ${valueColor}`}>
        {value}
      </span>
    </div>
  );
}
