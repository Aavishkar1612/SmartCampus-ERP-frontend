import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { UserPlus, Sparkles } from "lucide-react";
import "./AddStudent.css";

export default function AddStudent() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  /* ---------------- STUDENT ID GENERATION ---------------- */
  const generateStudentId = () => {
    if (!name || !studentClass) return "Auto-generated";

    const cleanClass = studentClass.replace(/[^a-zA-Z0-9]/g, "");
    const nameCode = name.replace(/[^a-zA-Z]/g, "").substring(0, 3).toUpperCase();
    const random = Math.floor(100 + Math.random() * 900);

    return `${cleanClass}-${nameCode}-${random}`;
  };

  const studentId = generateStudentId();

  /* ---------------- SUBMIT HANDLER ---------------- */
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");

    setTimeout(() => {
      setLoading(false);
      setSuccess("Student registered successfully!");
      setTimeout(() => navigate("/admin/students"), 1200);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="add-student-wrapper"
    >
      <div className="card add-student-card shadow-lg">

        {/* HEADER */}
        <div className="card-header-section">
          <div className="icon-box">
            <UserPlus size={20} />
          </div>
          <div>
            <h4 className="mb-1 fw-bold">Add New Student</h4>
            <p className="text-muted small mb-0">
              Register a student into the academic system
            </p>
          </div>
        </div>

        {/* AI TIP */}
        <div className="alert alert-primary d-flex align-items-start gap-2 mt-3">
          <Sparkles size={16} className="mt-1" />
          <div className="small">
            <strong>AI Tip:</strong> Use standardized class formats (e.g. 10-A,
            FY-CS) for better reporting & analytics.
          </div>
        </div>

        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="alert alert-success text-center mt-3">
            {success}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="mt-3">

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Student Full Name
            </label>
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Enter full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Class / Division
            </label>
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="e.g. 10-A"
              value={studentClass}
              onChange={(e) => setStudentClass(e.target.value)}
              required
            />
          </div>

          {/* STUDENT ID PREVIEW */}
          <div className="id-preview mb-4">
            <span className="fw-semibold text-muted">
              Student ID Preview:
            </span>
            <div className="id-code">{studentId}</div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="d-flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-lg flex-fill"
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                  ></span>
                  Saving...
                </>
              ) : (
                "Save Student"
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin/students")}
              className="btn btn-outline-secondary btn-lg flex-fill"
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </motion.div>
  );
}