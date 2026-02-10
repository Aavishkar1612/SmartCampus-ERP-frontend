import { useState } from "react"
import { Pencil, Lock, CalendarDays, Undo2, Sparkles } from "lucide-react"

/* ---------------- CONFIG ---------------- */

const PERIODS = ["9–10", "10–11", "11–12", "12–1", "2–3"]

const SUBJECTS = [
  "Maths",
  "English",
  "Science",
  "Computer",
  "Sports",
  "Library",
  "PT",
  "Free",
]

const SUBJECT_COLORS = {
  Maths: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  English: "bg-pink-50 text-pink-700 ring-pink-200",
  Science: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Computer: "bg-blue-50 text-blue-700 ring-blue-200",
  Sports: "bg-orange-50 text-orange-700 ring-orange-200",
  Library: "bg-purple-50 text-purple-700 ring-purple-200",
  PT: "bg-red-50 text-red-700 ring-red-200",
  Lunch: "bg-slate-200 text-slate-500 ring-slate-300 cursor-not-allowed",
  Free: "bg-slate-100 text-slate-500 ring-slate-200",
}

/* ---------------- MAIN ---------------- */

export default function Timetable() {
  const [role] = useState("admin")
  const canEdit = role === "admin"

  const [context, setContext] = useState({
    class: "FY",
    section: "A",
    semester: "Sem 1",
  })

  const [editCell, setEditCell] = useState(null)
  const [history, setHistory] = useState([])

  const [timetable, setTimetable] = useState({
    Monday: ["Maths", "English", "Science", "Lunch", "Computer"],
    Tuesday: ["Science", "Maths", "English", "Lunch", "Sports"],
    Wednesday: ["English", "Science", "Maths", "Lunch", "Library"],
    Thursday: ["Maths", "Computer", "Science", "Lunch", "English"],
    Friday: ["Science", "Maths", "English", "Lunch", "PT"],
  })

  /* ---------------- LOGIC ---------------- */

  const saveHistory = () =>
    setHistory((h) => [...h, JSON.parse(JSON.stringify(timetable))])

  const updateSubject = (day, index, subject) => {
    saveHistory()
    setTimetable((prev) => ({
      ...prev,
      [day]: prev[day].map((s, i) => (i === index ? subject : s)),
    }))
    setEditCell(null)
  }

  const undoLastChange = () => {
    if (!history.length) return
    const prev = history[history.length - 1]
    setHistory((h) => h.slice(0, -1))
    setTimetable(prev)
  }

  const autoGenerate = () => {
    saveHistory()
    const shuffled = [...SUBJECTS].sort(() => Math.random() - 0.5)
    const gen = {}

    Object.keys(timetable).forEach((day) => {
      gen[day] = [shuffled[0], shuffled[1], shuffled[2], "Lunch", shuffled[3]]
    })

    setTimetable(gen)
  }

  const hasConflict = (subjects) =>
    subjects.filter((s) => s !== "Lunch").length !==
    new Set(subjects.filter((s) => s !== "Lunch")).size

  /* ---------------- UI ---------------- */

  return (
    <div className="page-container">

      {/* ACTION BAR HEADER */}
      <div className="action-bar">
        <div>
          <h1>📅 Timetable Management</h1>
          <p className="subtext">Academics / Timetable</p>
        </div>

        {canEdit && (
          <div className="action-buttons">
            <button className="btn-primary" onClick={autoGenerate}>
              ✨ Auto Generate
            </button>
            <button
              className="btn-secondary"
              onClick={undoLastChange}
              disabled={!history.length}
            >
              ↩ Undo
            </button>
          </div>
        )}
      </div>

      {/* FILTERS */}
      <div className="filters">
        {["class", "section", "semester"].map((key) => (
          <select
            key={key}
            value={context[key]}
            onChange={(e) =>
              setContext({ ...context, [key]: e.target.value })
            }
          >
            <option>{context[key]}</option>
          </select>
        ))}
      </div>

      <Legend />

      {/* PERIOD HEADER */}
      <div className="grid grid-cols-6 gap-4 sticky top-0 z-10 py-3">
        <div>Day</div>
        {PERIODS.map((p) => (
          <div key={p} style={{ textAlign: "center" }}>
            {p}
          </div>
        ))}
      </div>

      {/* TIMETABLE CARD */}
      <div className="timetable-card">
        {Object.entries(timetable).map(([day, subjects]) => (
          <DayCard
            key={day}
            day={day}
            subjects={subjects}
            canEdit={canEdit}
            hasConflict={hasConflict(subjects)}
            onEdit={setEditCell}
          />
        ))}
      </div>

      {editCell && canEdit && (
        <EditModal
          {...editCell}
          onClose={() => setEditCell(null)}
          onSave={updateSubject}
        />
      )}
    </div>
  )
}

/* ---------------- COMPONENTS ---------------- */

function DayCard({ day, subjects, onEdit, canEdit, hasConflict }) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <strong>{day}</strong>
        {hasConflict && <span style={{ color: "#ef4444" }}>⚠ Conflict</span>}
      </div>

      <div className="grid grid-cols-5 gap-4">
        {subjects.map((sub, i) => (
          <SubjectCell
            key={i}
            subject={sub}
            canEdit={canEdit}
            onEdit={() => onEdit({ day, index: i, subject: sub })}
          />
        ))}
      </div>
    </div>
  )
}

function SubjectCell({ subject, onEdit, canEdit }) {
  const isLunch = subject === "Lunch"

  return (
    <div className={`cell ${isLunch ? "lunch" : ""}`}>
      {subject}
      {!isLunch && canEdit && <button onClick={onEdit}>✏</button>}
    </div>
  )
}

function EditModal({ day, index, subject, onSave, onClose }) {
  const [value, setValue] = useState(subject)

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl">
        <div className="p-4 border-b font-bold">Edit Subject</div>

        <div className="p-6 space-y-4">
          <select
            value={value}
            onChange={(e) => setValue(e.target.value)}
          >
            {Object.keys(SUBJECT_COLORS).map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <div className="flex gap-2">
            <button onClick={onClose}>Cancel</button>
            <button onClick={() => onSave(day, index, value)}>
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Legend() {
  return (
    <div className="legend">
      {Object.keys(SUBJECT_COLORS)
        .filter((s) => s !== "Free")
        .map((sub) => (
          <span key={sub}>{sub}</span>
        ))}
    </div>
  )
}
