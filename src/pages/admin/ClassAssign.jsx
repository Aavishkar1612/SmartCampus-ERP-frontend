import { useState } from "react"

export default function ClassAssign() {
  const [student, setStudent] = useState("")
  const [manualStudent, setManualStudent] = useState("")
  const [useManual, setUseManual] = useState(false)

  const [className, setClassName] = useState("")
  const [section, setSection] = useState("")
  const [assignments, setAssignments] = useState([])

  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)

  const students = ["Rahul Sharma", "Ananya Patil", "Rohit Verma", "Sneha Kulkarni"]
  const classes = ["FY", "SY", "TY"]
  const sections = ["A", "B", "C"]

  const assignClass = async () => {
    setError("")
    setSuccess("")

    const finalStudent = useManual ? manualStudent.trim() : student

    if (!finalStudent || !className || !section) {
      setError("All fields are required")
      return
    }

    const duplicate = assignments.find(
      (a) =>
        a.student === finalStudent &&
        a.className === className &&
        a.section === section
    )

    if (duplicate) {
      setError("This student is already assigned to this class & section")
      return
    }

    setLoading(true)

    // simulate API call
    await new Promise((res) => setTimeout(res, 700))

    setAssignments((prev) => [
      ...prev,
      {
        id: Date.now(),
        student: finalStudent,
        className,
        section,
      },
    ])

    setStudent("")
    setManualStudent("")
    setClassName("")
    setSection("")
    setSuccess("Student assigned successfully")
    setLoading(false)
  }

  return (
    <div className="p-6 bg-slate-100 min-h-screen">
      
      {/* PAGE HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Class & Section Assignment
        </h1>
        <p className="text-slate-500 text-sm">
          Assign students to classes and sections (Admin Control)
        </p>
      </div>

      {/* FORM CARD */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 max-w-2xl mb-8">
        <h2 className="font-semibold text-slate-700 mb-4">
          Assign Student
        </h2>

        <div className="space-y-4">

          {/* ERROR / SUCCESS */}
          {error && (
            <div className="bg-red-100 text-red-700 px-3 py-2 rounded text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-100 text-green-700 px-3 py-2 rounded text-sm">
              {success}
            </div>
          )}

          {/* STUDENT SELECTION */}
          {!useManual ? (
            <div>
              <label className="text-sm text-slate-600 mb-1 block">
                Select Student
              </label>
              <select
                value={student}
                onChange={(e) => setStudent(e.target.value)}
                className="w-full border border-slate-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Select Existing Student</option>
                {students.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <label className="text-sm text-slate-600 mb-1 block">
                Student Name
              </label>
              <input
                placeholder="Enter Student Name"
                value={manualStudent}
                onChange={(e) => setManualStudent(e.target.value)}
                className="w-full border border-slate-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}

          {/* TOGGLE BUTTON */}
          <button
            onClick={() => {
              setUseManual(!useManual)
              setStudent("")
              setManualStudent("")
            }}
            className="text-sm text-indigo-600 hover:underline w-fit"
          >
            {useManual ? "Select from existing students" : "Add student manually"}
          </button>

          {/* CLASS & SECTION */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-slate-600 mb-1 block">Class</label>
              <select
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="border border-slate-300 rounded-md px-3 py-2 w-full"
              >
                <option value="">Select Class</option>
                {classes.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm text-slate-600 mb-1 block">Section</label>
              <select
                value={section}
                onChange={(e) => setSection(e.target.value)}
                className="border border-slate-300 rounded-md px-3 py-2 w-full"
              >
                <option value="">Select Section</option>
                {sections.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          {/* ACTION */}
          <button
            onClick={assignClass}
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md font-medium transition disabled:opacity-60"
          >
            {loading ? "Assigning..." : "Assign Student"}
          </button>
        </div>
      </div>

      {/* ASSIGNMENTS TABLE */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 max-w-4xl">
        <h2 className="font-semibold text-slate-700 mb-4">
          Assigned Students
        </h2>

        {assignments.length === 0 ? (
          <p className="text-slate-500 text-sm">
            No students assigned yet.
          </p>
        ) : (
          <table className="w-full border-collapse">
            <thead className="bg-slate-100 text-slate-600 text-sm">
              <tr>
                <th className="border border-slate-200 px-3 py-2 text-left">Student</th>
                <th className="border border-slate-200 px-3 py-2 text-center">Class</th>
                <th className="border border-slate-200 px-3 py-2 text-center">Section</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map((a) => (
                <tr
                  key={a.id}
                  className="hover:bg-indigo-50 transition"
                >
                  <td className="border border-slate-200 px-3 py-2">
                    {a.student}
                  </td>
                  <td className="border border-slate-200 px-3 py-2 text-center">
                    {a.className}
                  </td>
                  <td className="border border-slate-200 px-3 py-2 text-center">
                    {a.section}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
