import { useState, useRef, useEffect } from "react"
import "./TeacherMessages.css"

export default function TeacherMessages() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "parent",
      text: "How is my child's performance?",
      time: new Date().toLocaleTimeString(),
    },
    {
      id: 2,
      sender: "teacher",
      text: "Your child is doing well in maths.",
      time: new Date().toLocaleTimeString(),
    },
  ])

  const [newMessage, setNewMessage] = useState("")
  const [sender, setSender] = useState("teacher")

  const chatEndRef = useRef(null)

  // Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const sendMessage = () => {
    if (!newMessage.trim()) return

    const messageObj = {
      id: Date.now(),
      sender,
      text: newMessage,
      time: new Date().toLocaleTimeString(),
    }

    setMessages([...messages, messageObj])
    setNewMessage("")
  }

  const deleteMessage = (id) => {
    setMessages(messages.filter((msg) => msg.id !== id))
  }

  return (
    <div className="chat-container">

      <div className="chat-header">
        <h1>Parent Communication</h1>
        <span>Total Messages: {messages.length}</span>
      </div>

      <div className="chat-box">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message ${msg.sender === "teacher" ? "right" : "left"}`}
          >
            <div className="message-bubble">
              <p>{msg.text}</p>
              <small>{msg.time}</small>
            </div>

            <button
              className="delete-btn"
              onClick={() => deleteMessage(msg.id)}
            >
              ✖
            </button>
          </div>
        ))}
        <div ref={chatEndRef}></div>
      </div>

      <div className="chat-controls">

        <select
          value={sender}
          onChange={(e) => setSender(e.target.value)}
          className="sender-select"
        >
          <option value="teacher">Teacher</option>
          <option value="parent">Parent</option>
        </select>

        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type your message..."
        />

        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  )
}