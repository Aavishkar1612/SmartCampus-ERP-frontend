import { getStudentId } from "../../utils/auth"

export default function ParentAnalytics() {
  const studentId = getStudentId()

  const data = {
    STU101: {
      attendance: 85,
      performance: "Good",
      rank: 12,
    },
  }[studentId]

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Performance Analytics</h2>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-500">Attendance</p>
          <p className="text-2xl font-bold">{data.attendance}%</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-500">Overall Performance</p>
          <p className="text-2xl font-bold">{data.performance}</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-500">Class Rank</p>
          <p className="text-2xl font-bold">{data.rank}</p>
        </div>
      </div>
    </div>
  )
}
