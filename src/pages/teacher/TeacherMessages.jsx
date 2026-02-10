import { useState } from "react"

export default function TeacherMessages() {
  const [messages, setMessages] = useState([
    { sender: "parent", text: "How is my child's performance?" },
    { sender: "teacher", text: "Your child is doing well in maths." },
  ])

  const [newMessage, setNewMessage] = useState("")

  const sendMessage = () => {
    if (!newMessage.trim()) return

    setMessages([...messages, { sender: "teacher", text: newMessage }])
    setNewMessage("")
  }

  return (
    <div className="p-6 flex flex-col h-[80vh]">
      <h1 className="text-2xl font-bold mb-4">Parent Communication</h1>

      <div className="flex-1 overflow-y-auto border p-4 mb-4 rounded">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`mb-3 ${
              msg.sender === "teacher" ? "text-right" : "text-left"
            }`}
          >
            <span
              className={`inline-block px-4 py-2 rounded ${
                msg.sender === "teacher"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              }`}
            >
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      <div className="flex">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 border p-2 rounded-l"
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-4 rounded-r"
        >
          Send
        </button>
      </div>
    </div>
  )
}
