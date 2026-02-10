import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { UserPlus, Sparkles } from "lucide-react";

export default function AddStudent() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [loading, setLoading] = useState(false);

  const studentId =
    name && studentClass
      ? `${studentClass.replace("-", "")}-${name
          .substring(0, 3)
          .toUpperCase()}-01`
      : "Auto-generated";

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      alert("✅ Student added successfully (demo)");
      navigate("/admin/students");
    }, 900);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-lg bg-white border border-slate-200 p-8 rounded-xl shadow-lg"
    >
      {/* HEADER */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-600 text-white rounded-lg">
          <UserPlus size={20} />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Add New Student</h1>
          <p className="text-sm text-slate-500">
            Register a student into the system
          </p>
        </div>
      </div>

      {/* AI TIP */}
      <div className="flex gap-2 items-start bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
        <Sparkles size={16} className="text-blue-600 mt-0.5" />
        <p className="text-sm text-blue-700">
          AI Tip: Use standardized class formats (e.g. 10-A, FY-CS) for better
          analytics.
        </p>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-sm font-semibold text-slate-600">
            Student Name
          </label>
          <input
            type="text"
            placeholder="Enter full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 border border-slate-300 p-2.5 w-full rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-600">
            Class / Division
          </label>
          <input
            type="text"
            placeholder="e.g. 10-A"
            value={studentClass}
            onChange={(e) => setStudentClass(e.target.value)}
            className="mt-1 border border-slate-300 p-2.5 w-full rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        {/* STUDENT ID PREVIEW */}
        <div className="bg-slate-50 border border-dashed border-slate-300 p-3 rounded text-sm">
          <span className="font-semibold text-slate-600">
            Student ID Preview:
          </span>{" "}
          <span className="font-mono text-slate-800">{studentId}</span>
        </div>

        {/* ACTIONS */}
        <div className="flex gap-3 pt-3">
          <button
            disabled={loading}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-semibold transition"
          >
            {loading ? "Saving..." : "Save Student"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/students")}
            className="flex-1 border border-slate-300 py-2.5 rounded-lg font-semibold hover:bg-slate-100 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </motion.div>
  );
}
