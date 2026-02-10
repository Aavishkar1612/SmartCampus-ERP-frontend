import { useState, useEffect } from "react"

const students = [
  { id: 1, name: "Amit Patil", roll: "01" },
  { id: 2, name: "Sneha Kulkarni", roll: "02" },
  { id: 3, name: "Rahul Deshmukh", roll: "03" },
]

export default function TeacherAttendance() {
  const [attendance, setAttendance] = useState({})
  const [date, setDate] = useState("")
  const [subject, setSubject] = useState("")

  const toggleAttendance = (id, status) => {
    setAttendance({ ...attendance, [id]: status })
  }

  const presentCount = Object.values(attendance).filter(
    (s) => s === "Present"
  ).length

  const absentCount = Object.values(attendance).filter(
    (s) => s === "Absent"
  ).length

  const saveAttendance = () => {
    const record = {
      date,
      subject,
      attendance,
    }
    localStorage.setItem("attendanceRecord", JSON.stringify(record))
    alert("Attendance saved successfully ✅")
  }

  const resetAttendance = () => {
    setAttendance({})
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Mark Attendance</h1>

      {/* Controls */}
      <div className="flex gap-4 bg-white p-4 rounded shadow">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 rounded"
        />

        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Select Subject</option>
          <option>Mathematics</option>
          <option>Science</option>
          <option>Computer Networks</option>
        </select>
      </div>

      {/* Attendance Table */}
      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 text-left">Roll</th>
            <th className="p-3 text-left">Student Name</th>
            <th className="p-3 text-center">Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.id} className="border-t">
              <td className="p-3">{s.roll}</td>
              <td className="p-3">{s.name}</td>
              <td className="p-3 text-center space-x-3">
                <button
                  onClick={() => toggleAttendance(s.id, "Present")}
                  className={`px-3 py-1 rounded ${
                    attendance[s.id] === "Present"
                      ? "bg-green-600 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  Present
                </button>

                <button
                  onClick={() => toggleAttendance(s.id, "Absent")}
                  className={`px-3 py-1 rounded ${
                    attendance[s.id] === "Absent"
                      ? "bg-red-600 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  Absent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Summary */}
      <div className="flex gap-6 font-semibold">
        <span className="text-green-600">Present: {presentCount}</span>
        <span className="text-red-600">Absent: {absentCount}</span>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <button
          onClick={saveAttendance}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Save Attendance
        </button>

        <button
          onClick={resetAttendance}
          className="bg-gray-400 text-white px-6 py-2 rounded hover:bg-gray-500"
        >
          Reset
        </button>
      </div>
    </div>
  )
}
