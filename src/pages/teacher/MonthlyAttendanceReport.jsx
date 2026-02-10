const reportData = [
  { name: "Amit Patil", present: 22, absent: 2 },
  { name: "Sneha Kulkarni", present: 20, absent: 4 },
  { name: "Rahul Deshmukh", present: 18, absent: 6 },
]

export default function MonthlyAttendanceReport() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Monthly Attendance Report</h1>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-indigo-600 text-white">
          <tr>
            <th className="p-3 text-left">Student</th>
            <th className="p-3 text-center">Present Days</th>
            <th className="p-3 text-center">Absent Days</th>
            <th className="p-3 text-center">Attendance %</th>
          </tr>
        </thead>

        <tbody>
          {reportData.map((s, index) => {
            const percent = Math.round(
              (s.present / (s.present + s.absent)) * 100
            )

            return (
              <tr key={index} className="border-t">
                <td className="p-3">{s.name}</td>
                <td className="p-3 text-center">{s.present}</td>
                <td className="p-3 text-center">{s.absent}</td>
                <td className="p-3 text-center font-semibold">
                  {percent}%
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
