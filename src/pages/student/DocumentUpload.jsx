import { useState } from "react";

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
    <div className="mt-16 ml-12 mr-12 max-w-4xl">

      {/* ===== Title ===== */}
      <h2 className="text-sm uppercase tracking-[0.35em] text-gray-500 text-center mb-12">
        Document Management
      </h2>

      {/* ===== Upload Card ===== */}
      <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 space-y-6">

        <SectionTitle title="Upload Student Document" />

        {/* File Info */}
        <InfoRow label="Accepted Formats" value="PDF, JPG, PNG (Max 5MB)" />
        <InfoRow label="Purpose" value="Identity / Academic / Certificates" />

        {/* Upload Area */}
        <div className="border-2 border-dashed border-slate-700 rounded-lg p-6 text-center">
          <p className="text-gray-400 mb-3">
            📄 Drag & drop your document here or browse
          </p>

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="block w-full text-sm text-gray-400
              file:mr-4 file:py-2 file:px-4
              file:rounded file:border-0
              file:text-sm file:font-medium
              file:bg-slate-800 file:text-gray-200
              hover:file:bg-slate-700 cursor-pointer"
          />
        </div>

        {/* Selected File */}
        {file && (
          <div className="flex items-center justify-between bg-slate-800 px-4 py-3 rounded">
            <span className="text-gray-300 truncate">
              📎 {file.name}
            </span>
            <span className="text-xs text-emerald-400 font-medium">
              Ready to upload
            </span>
          </div>
        )}

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-medium tracking-wide transition"
        >
          Upload Document
        </button>
      </div>
    </div>
  );
}

/* ================= Helper Components ================= */

function SectionTitle({ title }) {
  return (
    <h3 className="text-xs uppercase tracking-widest text-gray-400 border-b border-slate-700 pb-2">
      {title}
    </h3>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between text-sm border-b border-slate-800 pb-2">
      <span className="text-gray-400">{label}</span>
      <span className="text-gray-200 font-medium">{value}</span>
    </div>
  );
}
