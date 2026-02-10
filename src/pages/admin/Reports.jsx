import { FileText, Download, Sparkles } from "lucide-react";
import { useState } from "react";

/* =======================
   CONSTANTS / ENUMS
======================= */

const REPORT_TYPES = {
  ATTENDANCE: "Attendance Report",
  FEES: "Fees Report",
  PERFORMANCE: "Performance Report",
};

const EXPORT_FORMATS = ["PDF", "Excel", "CSV"];

const COLOR_MAP = {
  emerald: {
    border: "border-emerald-600",
    hover: "hover:shadow-emerald-200",
    icon: "text-emerald-600",
    button: "bg-emerald-600 hover:bg-emerald-700",
  },
  blue: {
    border: "border-blue-600",
    hover: "hover:shadow-blue-200",
    icon: "text-blue-600",
    button: "bg-blue-600 hover:bg-blue-700",
  },
  purple: {
    border: "border-purple-600",
    hover: "hover:shadow-purple-200",
    icon: "text-purple-600",
    button: "bg-purple-600 hover:bg-purple-700",
  },
};

/* =======================
   MAIN COMPONENT
======================= */

export default function Reports() {
  const [exporting, setExporting] = useState(null);
  const [format, setFormat] = useState("PDF");
  const [lastExported, setLastExported] = useState({});
  const [confirm, setConfirm] = useState(null);
  const [error, setError] = useState(null);

  const reports = [
    {
      type: REPORT_TYPES.ATTENDANCE,
      description: "Monthly & daily attendance insights",
      color: "emerald",
    },
    {
      type: REPORT_TYPES.FEES,
      description: "Revenue, pending & paid fees",
      color: "blue",
    },
    {
      type: REPORT_TYPES.PERFORMANCE,
      description: "Student academic performance",
      color: "purple",
    },
  ];

  /* =======================
     EXPORT LOGIC
  ======================= */

  const exportReport = async (type) => {
    setError(null);
    setExporting(type);

    try {
      // simulate API call
      await new Promise((res) => setTimeout(res, 1500));

      setLastExported((prev) => ({
        ...prev,
        [type]: new Date(),
      }));
    } catch (e) {
      setError("Failed to generate report. Please try again.");
    } finally {
      setExporting(null);
      setConfirm(null);
    }
  };

  const isBusy = exporting !== null;

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">
          Reports & Export
        </h1>

        {/* Format Selector */}
        <select
          value={format}
          onChange={(e) => setFormat(e.target.value)}
          className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          {EXPORT_FORMATS.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-100 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Report Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {reports.map((report) => (
          <ReportCard
            key={report.type}
            title={report.type}
            description={report.description}
            color={report.color}
            disabled={isBusy}
            loading={exporting === report.type}
            lastExported={lastExported[report.type]}
            onClick={() => setConfirm(report.type)}
          />
        ))}
      </div>

      {/* Confirmation Modal */}
      {confirm && (
        <ConfirmModal
          title={confirm}
          format={format}
          onCancel={() => setConfirm(null)}
          onConfirm={() => exportReport(confirm)}
        />
      )}

      {/* AI Insight section (no title text as requested) */}
      <AIInsight />
    </div>
  );
}

/* =======================
   REPORT CARD
======================= */

function ReportCard({
  title,
  description,
  color,
  onClick,
  loading,
  disabled,
  lastExported,
}) {
  const styles = COLOR_MAP[color];

  const formatTime = (date) =>
    date
      ? `Last exported: ${Math.floor(
          (Date.now() - date.getTime()) / 60000
        )} mins ago`
      : "Not generated yet";

  return (
    <div
      className={`bg-white p-6 rounded-xl shadow-lg border-t-4 ${styles.border} ${styles.hover}
      hover:-translate-y-1 transition-all duration-200`}
    >
      <div className="flex items-center gap-3 mb-4">
        <FileText className={styles.icon} />
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>

      <p className="text-sm text-gray-600 mb-4">{description}</p>

      <p className="text-xs text-gray-400 mb-5">
        {formatTime(lastExported)}
      </p>

      <button
        onClick={onClick}
        disabled={disabled}
        className={`flex items-center gap-2 px-4 py-2 ${styles.button} text-white rounded
        transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-${color}-600
        disabled:opacity-50`}
      >
        {loading ? (
          <span className="animate-spin">
            <Sparkles size={16} />
          </span>
        ) : (
          <Download size={16} />
        )}

        {loading ? "Generating..." : "Export"}
      </button>
    </div>
  );
}

/* =======================
   CONFIRM MODAL
======================= */

function ConfirmModal({ title, format, onCancel, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-[400px] shadow-xl">
        <h3 className="font-bold text-lg mb-3">Confirm Export</h3>
        <p className="text-sm text-gray-600 mb-6">
          Export <strong>{title}</strong> in <strong>{format}</strong> format?
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700"
          >
            Confirm Export
          </button>
        </div>
      </div>
    </div>
  );
}

/* =======================
   AI INSIGHT COMPONENT
======================= */

function AIInsight() {
  return (
    <div className="bg-gray-50 border p-6 rounded-xl">
      <p className="text-sm text-gray-700">
        Attendance consistency strongly correlates with academic performance.
        Institutions using automated reporting respond earlier to risk trends.
      </p>
    </div>
  );
}
