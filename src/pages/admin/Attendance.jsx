import { useState } from "react"

const initialData = [
  { id: 1, name: "Aavishkar Bhosale", class: "10-A", status: "Present" },
  { id: 2, name: "Sneha Patil", class: "9-B", status: "Absent" },
  { id: 3, name: "Sharvil Jadhav", class: "10-C", status: "Present" },
]
const handleAddStudent = () => {
  if (!newName || !newClass) return

  setRows((prev) => [
    {
      id: Date.now(),
      name: newName,
      class: newClass,
      status: "Present",
    },
    ...prev,
  ])

  setNewName("")
  setNewClass("")
  setSaved(false)
}

export default function Attendance() {
  const [date, setDate] = useState("")
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("All")
  const [rows, setRows] = useState(initialData)
  const [saved, setSaved] = useState(false)
const [newName, setNewName] = useState("")
const [newClass, setNewClass] = useState("")

  const toggleStatus = (id) => {
    setRows((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: s.status === "Present" ? "Absent" : "Present",
            }
          : s
      )
    )
    setSaved(false)
  }

  const filteredData = rows.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === "All" || s.status === filter
    return matchesSearch && matchesFilter
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="p-8 bg-slate-100 min-h-screen">

      {/* HEADER */}
      <div className="bg-white border border-slate-200 p-6 mb-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-800">
          Attendance Management
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Track and manage daily student attendance
        </p>
      </div>

      {/* FILTER BAR */}
      <div className="bg-white border border-slate-200 p-4 mb-6 shadow-sm flex flex-wrap gap-4 items-center">

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border border-slate-300 px-3 py-2 text-sm"
        />

        <input
          type="text"
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-slate-300 px-3 py-2 text-sm w-64"
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-slate-300 px-3 py-2 text-sm"
        >
          <option>All</option>
          <option>Present</option>
          <option>Absent</option>
        </select>

        <button
          onClick={handleSave}
          className="ml-auto bg-blue-600 text-white px-4 py-2 text-sm font-semibold hover:bg-blue-700 transition"
        >
          Save Attendance
        </button>
      </div>

      {/* SUCCESS MESSAGE */}
      {saved && (
        <div className="mb-4 text-sm font-semibold text-green-700 bg-green-100 px-4 py-2 border border-green-200">
          ✅ Attendance saved successfully (demo)
        </div>
      )}
      
      {/* ADD STUDENT BOX */}
<div className="bg-white border border-slate-200 p-4 mb-6 shadow-sm">
  <h2 className="text-sm font-bold text-slate-700 mb-3">
    ➕ Quick Add Student
  </h2>

  <div className="flex flex-wrap gap-3 items-center">
    <input
      type="text"
      placeholder="Student Name"
      value={newName}
      onChange={(e) => setNewName(e.target.value)}
      className="border border-slate-300 px-3 py-2 text-sm w-60"
    />

    <input
      type="text"
      placeholder="Class (e.g. 10-A)"
      value={newClass}
      onChange={(e) => setNewClass(e.target.value)}
      className="border border-slate-300 px-3 py-2 text-sm w-40"
    />

    <button
      onClick={handleAddStudent}
      className="bg-emerald-600 text-white px-4 py-2 text-sm font-semibold hover:bg-emerald-700 transition"
    >
      Add Student
    </button>
  </div>
</div>


      {/* TABLE */}
      <div className="bg-white border border-slate-200 shadow-sm">

        <table className="w-full text-sm">

          <thead className="bg-slate-50 text-slate-600 uppercase text-xs tracking-wider border-b">
            <tr>
              <th className="p-4 text-left">Student Name</th>
              <th className="p-4 text-left">Class</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-6 text-center text-slate-500">
                  No students found
                </td>
              </tr>
            ) : (
              filteredData.map((s) => (
                <tr
                  key={s.id}
                  className="border-t hover:bg-slate-50 transition"
                >
                  <td className="p-4 font-medium text-slate-800">
                    {s.name}
                  </td>

                  <td className="p-4 text-slate-600">{s.class}</td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 text-xs font-semibold ${
                        s.status === "Present"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => toggleStatus(s.id)}
                      className="px-3 py-1 text-xs font-semibold bg-slate-800 text-white hover:bg-slate-900 transition"
                    >
                      Toggle
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>
    </div>
  )
}
