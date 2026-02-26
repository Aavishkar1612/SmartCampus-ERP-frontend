import { FileText, Download, Sparkles } from "lucide-react";
import { useState } from "react";
import "./Reports.css";

/* =======================
   CONSTANTS
======================= */

const REPORT_TYPES = {
  ATTENDANCE: "Attendance Report",
  FEES: "Fees Report",
  PERFORMANCE: "Performance Report",
};

const EXPORT_FORMATS = ["PDF", "Excel", "CSV"];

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

  const exportReport = async (type) => {
    setError(null);
    setExporting(type);

    try {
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
    <div className="reports-container">
      <div className="reports-header">
        <h1>Reports & Export</h1>

        <select
          value={format}
          onChange={(e) => setFormat(e.target.value)}
        >
          {EXPORT_FORMATS.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </div>

      {error && <div className="alert error">{error}</div>}

      <div className="reports-grid">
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

      {confirm && (
        <ConfirmModal
          title={confirm}
          format={format}
          onCancel={() => setConfirm(null)}
          onConfirm={() => exportReport(confirm)}
        />
      )}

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
  const formatTime = (date) =>
    date
      ? `Last exported: ${Math.floor(
          (Date.now() - date.getTime()) / 60000
        )} mins ago`
      : "Not generated yet";

  return (
    <div className={`report-card ${color}`}>
      <div className="card-header">
        <FileText className="card-icon" />
        <h2>{title}</h2>
      </div>

      <p className="card-desc">{description}</p>
      <p className="card-meta">{formatTime(lastExported)}</p>

      <button
        onClick={onClick}
        disabled={disabled}
        className="export-btn"
      >
        {loading ? (
          <>
            <span className="spinner">
              <Sparkles size={16} />
            </span>
            Generating...
          </>
        ) : (
          <>
            <Download size={16} />
            Export
          </>
        )}
      </button>
    </div>
  );
}

/* =======================
   CONFIRM MODAL
======================= */

function ConfirmModal({ title, format, onCancel, onConfirm }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Confirm Export</h3>
        <p>
          Export <strong>{title}</strong> in{" "}
          <strong>{format}</strong> format?
        </p>

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn-primary" onClick={onConfirm}>
            Confirm Export
          </button>
        </div>
      </div>
    </div>
  );
}

/* =======================
   AI INSIGHT
======================= */

function AIInsight() {
  return (
    <div className="ai-insight">
      <p>
        Attendance consistency strongly correlates with academic
        performance. Institutions using automated reporting respond
        earlier to risk trends.
      </p>
    </div>
  );
}