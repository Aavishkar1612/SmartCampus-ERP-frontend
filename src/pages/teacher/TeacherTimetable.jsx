import { useState } from "react"

export default function TeacherTimetable() {
  const [timetable, setTimetable] = useState([
    { id: 1, day: "Monday", time: "9:00 - 10:00", subject: "Maths", className: "Class 5A" },
    { id: 2, day: "Monday", time: "11:00 - 12:00", subject: "Science", className: "Class 6B" },
    { id: 3, day: "Tuesday", time: "10:00 - 11:00", subject: "Maths", className: "Class 5A" },
  ])

  const [form, setForm] = useState({
    day: "",
    time: "",
    subject: "",
    className: "",
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const addPeriod = () => {
    if (!form.day || !form.time || !form.subject || !form.className) return

    setTimetable([
      ...timetable,
      { id: Date.now(), ...form },
    ])

    setForm({ day: "", time: "", subject: "", className: "" })
  }

  const deletePeriod = (id) => {
    setTimetable(timetable.filter((t) => t.id !== id))
  }

  return (
    <div>
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          📅 My Teaching Timetable
        </h1>
        <p className="text-sm text-gray-500">
          View and update your class schedule
        </p>
      </div>

      {/* ADD / UPDATE BOX */}
      <div className="bg-white border rounded-xl shadow p-5 mb-6">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">
          ➕ Add / Update Period
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            name="day"
            value={form.day}
            onChange={handleChange}
            placeholder="Day (e.g. Monday)"
            className="border px-3 py-2 rounded text-sm"
          />

          <input
            name="time"
            value={form.time}
            onChange={handleChange}
            placeholder="Time (9:00 - 10:00)"
            className="border px-3 py-2 rounded text-sm"
          />

          <input
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="border px-3 py-2 rounded text-sm"
          />

          <input
            name="className"
            value={form.className}
            onChange={handleChange}
            placeholder="Class (e.g. 5A)"
            className="border px-3 py-2 rounded text-sm"
          />
        </div>

        <button
          onClick={addPeriod}
          className="mt-4 bg-indigo-600 text-white px-5 py-2 text-sm font-semibold rounded hover:bg-indigo-700 transition"
        >
          Save Period
        </button>
      </div>

      {/* TIMETABLE TABLE */}
      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-4 text-left">Day</th>
              <th className="p-4 text-left">Time</th>
              <th className="p-4 text-left">Subject</th>
              <th className="p-4 text-left">Class</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {timetable.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-6 text-center text-gray-500">
                  No periods added
                </td>
              </tr>
            ) : (
              timetable.map((t) => (
                <tr key={t.id} className="border-t hover:bg-gray-50">
                  <td className="p-4 font-medium">{t.day}</td>
                  <td className="p-4">{t.time}</td>
                  <td className="p-4 font-semibold text-indigo-700">
                    {t.subject}
                  </td>
                  <td className="p-4">{t.className}</td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => deletePeriod(t.id)}
                      className="text-xs bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    >
                      Delete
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
