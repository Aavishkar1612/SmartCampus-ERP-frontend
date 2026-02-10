import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts"

const subjectData = [
  { subject: "Maths", score: 78 },
  { subject: "Science", score: 85 },
  { subject: "English", score: 72 },
  { subject: "History", score: 68 },
  { subject: "Computer", score: 90 },
]

const attendanceData = [
  { name: "Present", value: 82 },
  { name: "Absent", value: 18 },
]

const COLORS = ["#4ade80", "#f87171"]

export default function Analytics() {
  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold">Performance Analytics</h1>

      {/* SUBJECT WISE BAR CHART */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">
          Subject-wise Performance
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={subjectData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="subject" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="score" fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ATTENDANCE PIE CHART */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">
          Attendance Overview
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={attendanceData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {attendanceData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
