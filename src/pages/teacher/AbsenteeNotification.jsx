import { useState } from "react"

const absentees = [
  { id: 1, name: "Rahul Deshmukh", parent: "Mr. Deshmukh", class: "TY CSE" },
  { id: 2, name: "Sneha Kulkarni", parent: "Mrs. Kulkarni", class: "SY IT" },
]

export default function AbsenteeNotification() {
  const [sent, setSent] = useState([])

  const sendNotification = (id) => {
    if (!sent.includes(id)) {
      setSent((prev) => [...prev, id])
    }
  }

  return (
    <div className="space-y-6">
      
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          🚨 Absentee Notifications
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Notify parents of absent students instantly
        </p>
      </div>

      {/* LIST */}
      <div className="space-y-4">
        {absentees.map((s) => {
          const isSent = sent.includes(s.id)

          return (
            <div
              key={s.id}
              className="bg-white p-5 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center hover:shadow-md transition"
            >
              {/* STUDENT INFO */}
              <div>
                <p className="font-semibold text-gray-800">
                  {s.name}
                </p>
                <p className="text-sm text-gray-500">
                  Parent: {s.parent}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Class: {s.class}
                </p>
              </div>

              {/* ACTION */}
              <div className="flex items-center gap-3">
                {isSent && (
                  <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium">
                    ✔ Alert Sent
                  </span>
                )}

                <button
                  disabled={isSent}
                  onClick={() => sendNotification(s.id)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition ${
                    isSent
                      ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                      : "bg-red-600 text-white hover:bg-red-700"
                  }`}
                >
                  {isSent ? "Notified" : "Send Alert"}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
