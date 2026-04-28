import { useState } from "react"
import "./TeacherTimetable.css"

export default function TeacherTimetable() {

  const [timetable, setTimetable] = useState([
    { id: 1, day: "Monday", time: "09:00 - 10:00", subject: "Maths", className: "Class 5A" },
    { id: 2, day: "Monday", time: "11:00 - 12:00", subject: "Science", className: "Class 6B" },
    { id: 3, day: "Tuesday", time: "10:00 - 11:00", subject: "English", className: "Class 7A" },
  ])

  const [form, setForm] = useState({
    id: null,
    day: "",
    time: "",
    subject: "",
    className: "",
  })

  const [filterDay, setFilterDay] = useState("All")

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const savePeriod = () => {
    if (!form.day || !form.time || !form.subject || !form.className) {
      alert("Please fill all fields")
      return
    }

    const conflict = timetable.find(
      (t) =>
        t.day === form.day &&
        t.time === form.time &&
        t.id !== form.id
    )

    if (conflict) {
      alert("Time conflict detected for this day!")
      return
    }

    if (form.id) {
      setTimetable(
        timetable.map((t) =>
          t.id === form.id ? form : t
        )
      )
    } else {
      setTimetable([
        ...timetable,
        { ...form, id: Date.now() },
      ])
    }

    setForm({ id: null, day: "", time: "", subject: "", className: "" })
  }

  const editPeriod = (period) => {
    setForm(period)
  }

  const deletePeriod = (id) => {
    setTimetable(timetable.filter((t) => t.id !== id))
  }

  const filteredData =
    filterDay === "All"
      ? timetable
      : timetable.filter((t) => t.day === filterDay)

  return (
    <div className="timetable-container">

      <h1 className="page-title">📅 My Teaching Timetable</h1>
      <p className="subtitle">View and manage your class schedule</p>

      {/* Form Section */}
      <div className="card">
        <h2>{form.id ? "✏️ Edit Period" : "➕ Add Period"}</h2>

        <div className="form-grid">
          <select name="day" value={form.day} onChange={handleChange}>
            <option value="">Select Day</option>
            <option>Monday</option>
            <option>Tuesday</option>
            <option>Wednesday</option>
            <option>Thursday</option>
            <option>Friday</option>
            <option>Saturday</option>
          </select>

          <input
            type="text"
            name="time"
            value={form.time}
            onChange={handleChange}
            placeholder="09:00 - 10:00"
          />

          <input
            type="text"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Subject"
          />

          <input
            type="text"
            name="className"
            value={form.className}
            onChange={handleChange}
            placeholder="Class (e.g. 5A)"
          />
        </div>

        <button onClick={savePeriod} className="primary-btn">
          {form.id ? "Update Period" : "Save Period"}
        </button>
      </div>

      {/* Filter */}
      <div className="filter-box">
        <label>Filter by Day:</label>
        <select value={filterDay} onChange={(e) => setFilterDay(e.target.value)}>
          <option>All</option>
          <option>Monday</option>
          <option>Tuesday</option>
          <option>Wednesday</option>
          <option>Thursday</option>
          <option>Friday</option>
        </select>
      </div>

      {/* Summary */}
      <div className="summary">
        Total Periods: {filteredData.length}
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Day</th>
              <th>Time</th>
              <th>Subject</th>
              <th>Class</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty">
                  No periods available
                </td>
              </tr>
            ) : (
              filteredData.map((t) => (
                <tr key={t.id}>
                  <td>{t.day}</td>
                  <td>{t.time}</td>
                  <td className="subject">{t.subject}</td>
                  <td>{t.className}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editPeriod(t)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => deletePeriod(t.id)}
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