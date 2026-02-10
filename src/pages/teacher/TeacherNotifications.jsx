import { useState } from "react"

export default function TeacherNotifications() {
  const [message, setMessage] = useState("")

  const sendMessage = () => {
    alert("Message sent to parents!")
    setMessage("")
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">
        Parent Communication
      </h2>

      <div className="bg-white p-6 shadow rounded">
        <textarea
          rows="4"
          placeholder="Type message to parents..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border w-full p-3 mb-4"
        />

        <div className="flex gap-4">
          <button
            onClick={sendMessage}
            className="px-5 py-2 bg-blue-600 text-white rounded"
          >
            Send Message
          </button>

          <button className="px-5 py-2 bg-green-600 text-white rounded">
            Notify Absentees
          </button>

          <button className="px-5 py-2 bg-purple-600 text-white rounded">
            Send Result Update
          </button>
        </div>
      </div>
    </div>
  )
}
