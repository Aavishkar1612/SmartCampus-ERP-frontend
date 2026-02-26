import "./ParentNotifications.css";
import { getStudentId } from "../../utils/auth";

export default function ParentNotifications() {
  const studentId = getStudentId();

  const notifications = [
    {
      id: 1,
      type: "info",
      icon: "📢",
      title: "School Announcement",
      message: "Parent-Teacher meeting scheduled on Friday at 10:00 AM.",
      time: "2 hours ago",
    },
    {
      id: 2,
      type: "success",
      icon: "✅",
      title: "Fee Payment Successful",
      message: "₹15,000 fee payment received successfully.",
      time: "Yesterday",
    },
    {
      id: 3,
      type: "warning",
      icon: "⚠️",
      title: "Attendance Alert",
      message: "Your child was absent today in Mathematics lecture.",
      time: "2 days ago",
    },
    {
      id: 4,
      type: "alert",
      icon: "📘",
      title: "New Study Material",
      message: "Science Chapter 5 notes have been uploaded.",
      time: "3 days ago",
    },
  ];

  return (
    <div className="notifications-container">

      <h2 className="page-title">
        Notifications Center
      </h2>

      <div className="notifications-box">

        <SectionTitle
          title={`Notifications for Student ID: ${studentId}`}
        />

        {notifications.length > 0 ? (
          notifications.map((note) => (
            <NotificationCard key={note.id} data={note} />
          ))
        ) : (
          <p className="empty-message">
            🎉 No new notifications
          </p>
        )}
      </div>
    </div>
  );
}

/* ================= Helper Components ================= */

function SectionTitle({ title }) {
  return <h3 className="section-title">{title}</h3>;
}

function NotificationCard({ data }) {
  return (
    <div className={`notification-card ${data.type}`}>
      <div className="icon">{data.icon}</div>

      <div className="content">
        <p className="title">{data.title}</p>
        <p className="message">{data.message}</p>
      </div>

      <div className="time">{data.time}</div>
    </div>
  );
}