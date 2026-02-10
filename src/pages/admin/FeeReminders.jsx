export default function FeeReminders() {
  const reminders = [
    { name: "Aarav Patil", class: "Class 3", pending: 8000 },
    { name: "Sneha Deshmukh", class: "Class 5", pending: 12000 },
    { name: "Rohan Kulkarni", class: "Class 2", pending: 5000 },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Fee Reminders</h1>

      <div className="bg-white shadow rounded p-4">
        {reminders.map((r, i) => (
          <div
            key={i}
            className="flex justify-between items-center border-b py-3"
          >
            <div>
              <p className="font-semibold">{r.name}</p>
              <p className="text-sm text-gray-500">
                {r.class} | Pending ₹{r.pending}
              </p>
            </div>

            <button className="bg-red-600 text-white px-4 py-1 rounded">
              Send Reminder
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
