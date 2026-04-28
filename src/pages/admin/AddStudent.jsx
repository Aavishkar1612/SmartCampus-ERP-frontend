import { useNavigate } from "react-router-dom";
import {
  useState,
  useMemo,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { motion } from "framer-motion";
import { UserPlus, Sparkles } from "lucide-react";
import "./AddStudent.css";

/* ================= UTIL ================= */
const generateStudentId = (name, studentClass) => {
  if (!name || !studentClass) return "Auto-generated";

  const cleanClass = studentClass.replace(/[^a-zA-Z0-9]/g, "");
  const nameCode = name
    .replace(/[^a-zA-Z]/g, "")
    .slice(0, 3)
    .toUpperCase();

  const hash = Math.abs(
    [...name + studentClass].reduce(
      (acc, char) => acc + char.charCodeAt(0),
      0
    )
  )
    .toString()
    .slice(0, 3);

  return `${cleanClass}-${nameCode}-${hash}`;
};

export default function AddStudent() {
  const navigate = useNavigate();
  const nameRef = useRef(null);

  /* ================= STATE ================= */
  const [form, setForm] = useState({
    name: "",
    studentClass: "",
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  /* ================= AUTO FOCUS ================= */
  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  /* ================= VALIDATION ================= */
  const validate = useCallback((values) => {
    const newErrors = {};

    if (!values.name.trim()) {
      newErrors.name = "Name is required";
    } else if (values.name.trim().length < 3) {
      newErrors.name = "Minimum 3 characters required";
    }

    if (!values.studentClass.trim()) {
      newErrors.studentClass = "Class is required";
    }

    return newErrors;
  }, []);

  /* ================= LIVE VALIDATION ================= */
  useEffect(() => {
    const timer = setTimeout(() => {
      setErrors(validate(form));
    }, 300); // debounce

    return () => clearTimeout(timer);
  }, [form, validate]);

  /* ================= STUDENT ID ================= */
  const studentId = useMemo(() => {
    return generateStudentId(form.name, form.studentClass);
  }, [form]);

  /* ================= HANDLERS ================= */
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const handleBlur = useCallback((e) => {
    setTouched((prev) => ({
      ...prev,
      [e.target.name]: true,
    }));
  }, []);

  /* ================= SUBMIT ================= */
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      const validationErrors = validate(form);
      setErrors(validationErrors);
      setTouched({
        name: true,
        studentClass: true,
      });

      if (Object.keys(validationErrors).length > 0) return;

      try {
        setLoading(true);

        // 🔌 Replace with real API
        await new Promise((res) => setTimeout(res, 1000));

        setSuccess("Student registered successfully!");

        setTimeout(() => {
          navigate("/admin/students");
        }, 1200);
      } catch (err) {
        setErrors({ api: "Something went wrong. Try again." });
      } finally {
        setLoading(false);
      }
    },
    [form, validate, navigate]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="add-student-wrapper"
    >
      <div className="card add-student-card shadow-lg">
        
        {/* ================= HEADER ================= */}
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

        {/* ================= AI TIP ================= */}
        <div className="alert alert-primary d-flex gap-2 mt-3">
          <Sparkles size={16} />
          <div className="small">
            <strong>AI Tip:</strong> Use formats like <b>10-A</b>, <b>FY-CS</b>
          </div>
        </div>

        {/* ================= API ERROR ================= */}
        {errors.api && (
          <div className="alert alert-danger mt-3">{errors.api}</div>
        )}

        {/* ================= SUCCESS ================= */}
        {success && (
          <div className="alert alert-success mt-3">{success}</div>
        )}

        {/* ================= FORM ================= */}
        <form onSubmit={handleSubmit} noValidate className="mt-3">

          {/* NAME */}
          <div className="mb-3">
            <label htmlFor="name" className="form-label fw-semibold">
              Student Name
            </label>

            <input
              ref={nameRef}
              id="name"
              name="name"
              type="text"
              className={`form-control form-control-lg ${
                errors.name && touched.name ? "is-invalid" : ""
              }`}
              placeholder="Enter full name"
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={loading}
              aria-invalid={!!errors.name}
            />

            {errors.name && touched.name && (
              <div className="invalid-feedback">{errors.name}</div>
            )}
          </div>

          {/* CLASS */}
          <div className="mb-3">
            <label htmlFor="studentClass" className="form-label fw-semibold">
              Class / Division
            </label>

            <input
              id="studentClass"
              name="studentClass"
              type="text"
              className={`form-control form-control-lg ${
                errors.studentClass && touched.studentClass
                  ? "is-invalid"
                  : ""
              }`}
              placeholder="e.g. 10-A"
              value={form.studentClass}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={loading}
            />

            {errors.studentClass && touched.studentClass && (
              <div className="invalid-feedback">
                {errors.studentClass}
              </div>
            )}
          </div>

          {/* ID PREVIEW */}
          <div className="id-preview mb-4">
            <span className="fw-semibold text-muted">
              Student ID Preview:
            </span>
            <div className="id-code">{studentId}</div>
          </div>

          {/* ACTIONS */}
          <div className="d-flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-lg flex-fill"
            >
              {loading ? "Saving..." : "Save Student"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin/students")}
              className="btn btn-outline-secondary btn-lg flex-fill"
              disabled={loading}
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </motion.div>
  );
}