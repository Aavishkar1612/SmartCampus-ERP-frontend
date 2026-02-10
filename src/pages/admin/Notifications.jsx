import { useState } from "react"

export default function Notifications() {
  const [message, setMessage] = useState("")
  const [notifications, setNotifications] = useState([])

  const handleAdd = () => {
    if (!message.trim()) return

    setNotifications([
      {
        id: Date.now(),
        text: message,
        time: new Date().toLocaleString(),
      },
      ...notifications,
    ])

    setMessage("")
  }

  const handleDelete = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>🔔 Notifications Center</h1>
        <p style={styles.subtitle}>
          Broadcast updates to students & staff in real-time
        </p>
      </div>

      {/* Add Notification */}
      <div style={styles.card}>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type an important announcement..."
          style={styles.textarea}
        />

        <button onClick={handleAdd} style={styles.addButton}>
          🚀 Send Notification
        </button>
      </div>

      {/* Notifications List */}
      <div style={{ marginTop: 30 }}>
        {notifications.length === 0 ? (
          <div style={styles.emptyState}>
            📭 No notifications yet. Start by sending one!
          </div>
        ) : (
          notifications.map((n) => (
            <div key={n.id} style={styles.notification}>
              <div>
                <p style={styles.notificationText}>{n.text}</p>
                <span style={styles.time}>{n.time}</span>
              </div>

              <button
                onClick={() => handleDelete(n.id)}
                style={styles.deleteBtn}
              >
                ❌
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

/* ================= STYLES ================= */

const styles = {
  page: {
    padding: "30px",
    maxWidth: "900px",
    margin: "0 auto",
    fontFamily: "Inter, system-ui, sans-serif",
  },

  header: {
    marginBottom: "25px",
  },

  title: {
    fontSize: "28px",
    fontWeight: "800",
    background: "linear-gradient(90deg, #2563eb, #9333ea)",
    WebkitBackgroundClip: "text",
    color: "transparent",
  },

  subtitle: {
    color: "#6b7280",
    marginTop: "6px",
  },

  card: {
    background: "rgba(255,255,255,0.9)",
    backdropFilter: "blur(12px)",
    borderRadius: "16px",
    padding: "20px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
  },

  textarea: {
    width: "100%",
    minHeight: "90px",
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
    fontSize: "15px",
    outline: "none",
    resize: "none",
    marginBottom: "12px",
  },

  addButton: {
    background: "linear-gradient(90deg, #2563eb, #1e40af)",
    color: "#fff",
    padding: "12px 18px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    transition: "transform 0.15s ease",
  },

  emptyState: {
    textAlign: "center",
    color: "#9ca3af",
    marginTop: "40px",
    fontSize: "16px",
  },

  notification: {
    background: "#fff",
    padding: "16px",
    borderRadius: "14px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 10px 20px rgba(0,0,0,0.06)",
    marginBottom: "12px",
  },

  notificationText: {
    fontWeight: "500",
    marginBottom: "4px",
  },

  time: {
    fontSize: "12px",
    color: "#6b7280",
  },

  deleteBtn: {
    background: "transparent",
    border: "none",
    fontSize: "18px",
    cursor: "pointer",
  },
}
