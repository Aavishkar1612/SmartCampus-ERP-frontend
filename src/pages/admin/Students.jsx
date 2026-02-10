import { useEffect, useState } from "react"
import { getStudents } from "../../api/student.service"

export default function Students() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Add Student Form State
  const [name, setName] = useState("")
  const [studentClass, setStudentClass] = useState("")
  const [status, setStatus] = useState("Active")

  useEffect(() => {
    let isMounted = true

    const fetchStudents = async () => {
      try {
        const data = await getStudents()
        if (isMounted) setStudents(data || [])
      } catch (err) {
        console.error(err)
        if (isMounted) setError("Failed to load students")
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchStudents()
    return () => (isMounted = false)
  }, [])

  const handleAddStudent = () => {
    if (!name.trim() || !studentClass.trim()) return

    const newStudent = {
      id: Date.now(), // frontend-safe unique id
      name,
      class: studentClass,
      status
    }

    setStudents((prev) => [newStudent, ...prev])
    setName("")
    setStudentClass("")
    setStatus("Active")
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">
          Student Management
        </h1>
        <span className="text-sm text-gray-500">
          Total: {students.length}
        </span>
      </div>

      {/* Add Student Card */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">
          Add New Student
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="text"
            placeholder="Class"
            value={studentClass}
            onChange={(e) => setStudentClass(e.target.value)}
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <button
            onClick={handleAddStudent}
            className="bg-blue-600 text-white rounded-lg px-4 py-2 font-semibold hover:bg-blue-700 transition"
          >
            Add Student
          </button>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        {loading && (
          <div className="p-6 text-center text-gray-500">
            Loading students...
          </div>
        )}

        {error && (
          <div className="p-6 text-center text-red-500">
            {error}
          </div>
        )}

        {!loading && !error && (
          <table className="w-full text-left">
            <thead className="bg-gray-100 text-sm uppercase text-gray-600">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Class</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {students.map((s) => (
                <tr
                  key={s.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="p-3 font-medium">{s.name}</td>
                  <td className="p-3">{s.class}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        s.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {s.status}
                    </span>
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
