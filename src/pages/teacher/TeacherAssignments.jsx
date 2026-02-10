import { useState } from "react"

export default function TeacherAssignments() {
  const [assignments, setAssignments] = useState([
    { id: 1, title: "Math Homework", grade: "" },
    { id: 2, title: "Science Project", grade: "" },
  ])

  const gradeAssignment = (id, grade) => {
    setAssignments(
      assignments.map((a) =>
        a.id === id ? { ...a, grade } : a
      )
    )
  }

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="bg-white border border-slate-200 p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-800">
          Assignment Management
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Upload assignments and grade student submissions
        </p>
      </div>

      {/* UPLOAD ASSIGNMENT */}
      <div className="bg-white border border-slate-200 p-6 shadow-sm">
        <h2 className="text-sm font-bold text-slate-700 mb-4 uppercase">
          Upload New Assignment
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            className="border border-slate-300 px-3 py-2 text-sm"
            placeholder="Assignment Title"
          />

          <input
            type="file"
            className="border border-slate-300 px-3 py-2 text-sm bg-white"
          />

          <button className="bg-indigo-600 text-white px-4 py-2 text-sm font-semibold hover:bg-indigo-700 transition">
            Upload Assignment
          </button>
        </div>
      </div>

      {/* ASSIGNMENT GRADING TABLE */}
      <div className="bg-white border border-slate-200 shadow-sm">

        <div className="px-6 py-4 border-b">
          <h2 className="text-sm font-bold text-slate-700 uppercase">
            Grade Assignments
          </h2>
        </div>

        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600 uppercase text-xs tracking-wider border-b">
            <tr>
              <th className="p-4 text-left">Assignment</th>
              <th className="p-4 text-center">Grade</th>
            </tr>
          </thead>

          <tbody>
            {assignments.length === 0 ? (
              <tr>
                <td colSpan="2" className="p-6 text-center text-slate-500">
                  No assignments available
                </td>
              </tr>
            ) : (
              assignments.map((a) => (
                <tr
                  key={a.id}
                  className="border-t hover:bg-slate-50 transition"
                >
                  <td className="p-4 font-medium text-slate-800">
                    {a.title}
                  </td>

                  <td className="p-4 text-center">
                    <input
                      value={a.grade}
                      onChange={(e) =>
                        gradeAssignment(a.id, e.target.value)
                      }
                      className="border border-slate-300 px-2 py-1 w-24 text-center text-sm"
                      placeholder="Marks"
                    />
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
