import { useState, useMemo } from "react"

const PASS_MARKS = 40

const initialData = [
  { id: 1, name: "Rahul Sharma", subject: "Mathematics", marks: 78 },
  { id: 2, name: "Sneha Patil", subject: "Science", marks: 92 },
  { id: 3, name: "Amit Verma", subject: "English", marks: 35 },
  { id: 4, name: "Neha Kulkarni", subject: "Physics", marks: 44 },
  { id: 5, name: "Rohit Deshmukh", subject: "Chemistry", marks: 67 },
  { id: 6, name: "Pooja Jadhav", subject: "Computer Science", marks: 88 },
  { id: 7, name: "Akash More", subject: "History", marks: 51 },
]

export default function Results() {
  const [results, setResults] = useState(initialData)
  const [selected, setSelected] = useState(null)
  const [editMarks, setEditMarks] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [showAdd, setShowAdd] = useState(false)

  /* ---------------- LOGIC ---------------- */

  const isPass = (m) => m >= PASS_MARKS
  const grade = (m) =>
    m >= 85 ? "A" : m >= 60 ? "B" : m >= 40 ? "C" : "F"

  const filteredResults = useMemo(() => {
    return results.filter(r =>
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.subject.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [results, searchQuery])

  const stats = useMemo(() => {
    const total = results.length
    const passed = results.filter(r => isPass(r.marks)).length
    const failed = total - passed
    const avg = total
      ? (results.reduce((s, r) => s + r.marks, 0) / total).toFixed(1)
      : 0
    return { total, passed, failed, avg }
  }, [results])

  const handleDelete = (id) => {
    if (confirm("Delete this student record?")) {
      setResults(prev => prev.filter(r => r.id !== id))
    }
  }

  const handleSave = () => {
    const val = Number(editMarks)
    if (val < 0 || val > 100) return alert("Marks must be between 0–100")

    setResults(prev =>
      prev.map(r =>
        r.id === selected.id ? { ...r, marks: val } : r
      )
    )
    setSelected(null)
  }

  const handleAdd = (e) => {
    e.preventDefault()
    const form = e.target
    const newEntry = {
      id: Date.now(),
      name: form.name.value,
      subject: form.subject.value,
      marks: Number(form.marks.value),
    }
    setResults(prev => [newEntry, ...prev])
    form.reset()
    setShowAdd(false)
  }

  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex font-sans">

      {/* SIDEBAR */}
      <aside className="w-64 bg-white/80 backdrop-blur border-r hidden md:flex flex-col">
        <div className="p-6 font-black text-indigo-600 text-xl">
          SmartCampus
        </div>
        <nav className="px-4 space-y-1">
          {["Dashboard", "Students", "Attendance", "Results"].map(item => (
            <div
              key={item}
              className={`px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer
              ${item === "Results"
                ? "bg-indigo-100 text-indigo-700"
                : "text-slate-500 hover:bg-slate-100"}`}
            >
              {item}
            </div>
          ))}
        </nav>
      </aside>

      {/* MAIN */}
      <main className="flex-1 p-8">

        {/* BREADCRUMB + ACTION */}
        <div className="flex justify-between items-center mb-8">
          <p className="text-sm text-slate-500">
            Academics / Examination / Results
          </p>
          <button
            onClick={() => setShowAdd(true)}
            className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold shadow hover:bg-indigo-700 transition"
          >
            + Add Result
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <Stat label="Total Students" value={stats.total} color="indigo" />
          <Stat label="Passed" value={stats.passed} color="emerald" />
          <Stat label="Failed" value={stats.failed} color="rose" />
          <Stat label="Average Marks" value={stats.avg} color="purple" />
        </div>

        {/* SEARCH */}
        <input
          placeholder="Search by student or subject..."
          className="mb-6 w-full max-w-md px-4 py-3 rounded-xl bg-white shadow border outline-none focus:ring-2 focus:ring-indigo-400"
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        {/* TABLE */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-100 sticky top-0 z-10">
              <tr className="text-xs uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4 text-left">Student</th>
                <th className="px-6 py-4 text-left">Subject</th>
                <th className="px-6 py-4 text-center">Marks</th>
                <th className="px-6 py-4 text-center">Grade</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {filteredResults.map(r => (
                <tr key={r.id} className="hover:bg-indigo-50/40 transition">
                  <td className="px-6 py-4 font-semibold">{r.name}</td>
                  <td className="px-6 py-4 text-slate-500">{r.subject}</td>
                  <td className="px-6 py-4 text-center font-bold">{r.marks}</td>
                  <td className="px-6 py-4 text-center font-bold">{grade(r.marks)}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold
                      ${isPass(r.marks)
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-rose-100 text-rose-700"}`}>
                      {isPass(r.marks) ? "PASS" : "FAIL"}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex justify-center gap-2">
                    <button
                      onClick={() => { setSelected(r); setEditMarks(r.marks) }}
                      className="px-3 py-1 rounded-lg text-indigo-600 hover:bg-indigo-100"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="px-3 py-1 rounded-lg text-rose-600 hover:bg-rose-100"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}

              {filteredResults.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-10 text-slate-400">
                    No results found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* MODALS */}
      {selected && (
        <Modal title="Edit Marks" onClose={() => setSelected(null)}>
          <input
            value={editMarks}
            onChange={(e) => setEditMarks(e.target.value)}
            type="number"
            className="w-full text-center text-2xl font-bold border rounded-xl p-4"
          />
          <button
            onClick={handleSave}
            className="w-full mt-4 py-3 bg-indigo-600 text-white rounded-xl font-bold"
          >
            Save Changes
          </button>
        </Modal>
      )}

      {showAdd && (
        <Modal title="Add New Result" onClose={() => setShowAdd(false)}>
          <form onSubmit={handleAdd} className="space-y-4">
            <input name="name" required placeholder="Student Name" className="input" />
            <input name="subject" required placeholder="Subject" className="input" />
            <input name="marks" required type="number" placeholder="Marks" className="input" />
            <button className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold">
              Add Result
            </button>
          </form>
        </Modal>
      )}
    </div>
  )
}

/* ---------- REUSABLE COMPONENTS ---------- */

function Stat({ label, value, color }) {
  const colors = {
    indigo: "from-indigo-500 to-indigo-700",
    emerald: "from-emerald-500 to-emerald-700",
    rose: "from-rose-500 to-rose-700",
    purple: "from-purple-500 to-purple-700",
  }
  return (
    <div className={`rounded-2xl p-6 text-white shadow bg-gradient-to-r ${colors[color]}`}>
      <div className="text-xs uppercase opacity-80">{label}</div>
      <div className="text-3xl font-bold mt-1">{value}</div>
    </div>
  )
}

function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-96 rounded-2xl p-6 shadow-xl">
        <h3 className="font-bold text-lg mb-4">{title}</h3>
        {children}
        <button onClick={onClose} className="mt-4 text-sm text-slate-400 w-full">
          Cancel
        </button>
      </div>
    </div>
  )
}
