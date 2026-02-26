import { useState } from "react";
import "./Elearning.css";

const materials = [
  {
    id: 1,
    subject: "Computer Science",
    title: "Python Programming – Introduction",
    type: "Video",
    teacher: "CodeWithHarry",
    videoId: "rfscVS0vtbw",
  },
  {
    id: 2,
    subject: "Mathematics",
    title: "Algebra Basics",
    type: "PDF",
    teacher: "Mr. Patil",
  },
  {
    id: 3,
    subject: "Science",
    title: "Photosynthesis Explained",
    type: "Video",
    teacher: "Ms. Sharma",
    videoId: "UPBMG5EYydo",
  },
  {
    id: 4,
    subject: "English",
    title: "Grammar Notes",
    type: "Notes",
    teacher: "Mr. Deshmukh",
  },
];

export default function Elearning() {
  const [subjectFilter, setSubjectFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  const subjects = ["All", ...new Set(materials.map((m) => m.subject))];
  const types = ["All", "PDF", "Video", "Notes"];

  const filteredMaterials = materials.filter(
    (m) =>
      (subjectFilter === "All" || m.subject === subjectFilter) &&
      (typeFilter === "All" || m.type === typeFilter)
  );

  return (
    <div className="elearning-container">
      {/* HEADER */}
      <div className="elearning-header">
        <h1>E-Learning Resources</h1>
        <p>Digital lectures, notes & study materials for students</p>
      </div>

      {/* FILTERS */}
      <div className="elearning-filters">
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
        >
          {subjects.map((s, i) => (
            <option key={i}>{s}</option>
          ))}
        </select>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          {types.map((t, i) => (
            <option key={i}>{t}</option>
          ))}
        </select>
      </div>

      {/* CONTENT GRID */}
      <div className="materials-grid">
        {filteredMaterials.length === 0 ? (
          <div className="empty-state">
            No materials found for selected filters.
          </div>
        ) : (
          filteredMaterials.map((m) => (
            <div key={m.id} className="material-card">
              {m.type === "Video" && m.videoId && (
                <div className="video-wrapper">
                  <iframe
                    src={`https://www.youtube.com/embed/${m.videoId}`}
                    title={m.title}
                    allowFullScreen
                  />
                </div>
              )}

              <div className="card-body">
                <h3>{m.title}</h3>
                <p className="subject">Subject: {m.subject}</p>
                <p className="teacher">
                  Instructor: <span>{m.teacher}</span>
                </p>

                <div className="card-footer">
                  <span
                    className={
                      m.type === "PDF"
                        ? "badge badge-pdf"
                        : m.type === "Video"
                        ? "badge badge-video"
                        : "badge badge-notes"
                    }
                  >
                    {m.type}
                  </span>

                  <button className="btn-action">
                    {m.type === "Video" ? "Watch" : "Open"}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}