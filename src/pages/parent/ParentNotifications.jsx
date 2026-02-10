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
    <div className="mt-16 ml-12 mr-12 max-w-5xl space-y-10">

      {/* ===== Page Title ===== */}
      <h2 className="text-sm uppercase tracking-[0.35em] text-gray-500 text-center">
        Notifications Center
      </h2>

      {/* ===== Notification List ===== */}
      <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 space-y-4">

        <SectionTitle title={`Notifications for Student ID: ${studentId}`} />

        {notifications.map((note) => (
          <NotificationCard key={note.id} data={note} />
        ))}

        {notifications.length === 0 && (
          <p className="text-gray-400 text-sm text-center py-6">
            🎉 No new notifications
          </p>
        )}
      </div>
    </div>
  );
}

/* ================= Helper Components ================= */

function SectionTitle({ title }) {
  return (
    <h3 className="text-xs uppercase tracking-widest text-gray-400 border-b border-slate-700 pb-2 mb-4">
      {title}
    </h3>
  );
}

function NotificationCard({ data }) {
  const borderColor =
    data.type === "success"
      ? "border-emerald-500"
      : data.type === "warning"
      ? "border-yellow-500"
      : data.type === "alert"
      ? "border-indigo-500"
      : "border-slate-600";

  return (
    <div
      className={`flex items-start gap-4 bg-slate-800 border-l-4 ${borderColor} rounded p-4 hover:bg-slate-700 transition`}
    >
      {/* Icon */}
      <div className="text-2xl">{data.icon}</div>

      {/* Content */}
      <div className="flex-1">
        <p className="text-gray-200 font-medium">{data.title}</p>
        <p className="text-sm text-gray-400 mt-1">{data.message}</p>
      </div>

      {/* Time */}
      <div className="text-xs text-gray-500 whitespace-nowrap">
        {data.time}
      </div>
    </div>
  );
}
