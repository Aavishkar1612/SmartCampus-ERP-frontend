import { useState } from "react";
import "./DocumentUpload.css";

export default function DocumentUpload() {
  const [file, setFile] = useState(null);

  const handleUpload = () => {
    if (!file) {
      alert("Please select a document to upload");
      return;
    }
    alert(`Document uploaded successfully: ${file.name}`);
  };

  return (
    <div className="document-container">

      {/* ===== Page Title ===== */}
      <h2 className="document-title">Document Management</h2>

      <div className="document-card">

        <SectionTitle title="Upload Student Document" />

        <InfoRow label="Accepted Formats" value="PDF, JPG, PNG (Max 5MB)" />
        <InfoRow label="Purpose" value="Identity / Academic / Certificates" />

        {/* Upload Area */}
        <div className="upload-area">
          <p className="upload-text">
            📄 Drag & drop your document here or browse
          </p>

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="file-input"
          />
        </div>

        {/* Selected File Preview */}
        {file && (
          <div className="file-preview">
            <span className="file-name">📎 {file.name}</span>
            <span className="file-status">Ready to upload</span>
          </div>
        )}

        {/* Upload Button */}
        <button className="upload-btn" onClick={handleUpload}>
          Upload Document
        </button>
      </div>
    </div>
  );
}

/* ===== Reusable Components ===== */

function SectionTitle({ title }) {
  return <h3 className="section-title">{title}</h3>;
}

function InfoRow({ label, value }) {
  return (
    <div className="info-row">
      <span className="info-label">{label}</span>
      <span className="info-value">{value}</span>
    </div>
  );
}