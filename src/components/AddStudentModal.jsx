import { useState } from "react"

export default function AddStudentModal({ onClose, onAdd }) {
  const [name, setName] = useState("")
  const [studentClass, setStudentClass] = useState("")
  const [status, setStatus] = useState("Active")
  const [error, setError] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!name || !studentClass) {
      setError("All fields are required")
      return
    }

    const newStudent = {
      id: Date.now(),
      name,
      class: studentClass,
      status,
    }

    onAdd(newStudent)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white w-96 rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-4">Add Student</h2>

        {error && (
          <p className="text-red-600 text-sm mb-3">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Student Name"
            className="w-full p-2 border rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Class (e.g. 10-A)"
            className="w-full p-2 border rounded"
            value={studentClass}
            onChange={(e) => setStudentClass(e.target.value)}
          />

          <select
            className="w-full p-2 border rounded"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <div className="flex justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
