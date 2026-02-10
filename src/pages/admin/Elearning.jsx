import { useState } from "react"

const materials = [
  {
    id: 1,
    subject: "Computer Science",
    title: "Python Programming – Introduction",
    type: "Video",
    teacher: "CodeWithHarry",
    videoId: "rfscVS0vtbw", // YouTube video ID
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
]

export default function Elearning() {
  const [subjectFilter, setSubjectFilter] = useState("All")
  const [typeFilter, setTypeFilter] = useState("All")

  const subjects = ["All", ...new Set(materials.map(m => m.subject))]
  const types = ["All", "PDF", "Video", "Notes"]

  const filteredMaterials = materials.filter(m =>
    (subjectFilter === "All" || m.subject === subjectFilter) &&
    (typeFilter === "All" || m.type === typeFilter)
  )

  return (
    <div className="p-6 bg-slate-100 min-h-screen">

      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">
          E-Learning Resources
        </h1>
        <p className="text-sm text-slate-500">
          Digital lectures, notes & study materials for students
        </p>
      </div>

      {/* FILTERS */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 mb-6 flex gap-4 flex-wrap">
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="border rounded-md px-3 py-2 text-sm"
        >
          {subjects.map((s, i) => (
            <option key={i}>{s}</option>
          ))}
        </select>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="border rounded-md px-3 py-2 text-sm"
        >
          {types.map((t, i) => (
            <option key={i}>{t}</option>
          ))}
        </select>
      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredMaterials.map((m) => (
          <div
            key={m.id}
            className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition"
          >
            {/* VIDEO PREVIEW */}
            {m.type === "Video" && m.videoId && (
              <div className="aspect-video bg-black">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${m.videoId}`}
                  title={m.title}
                  allowFullScreen
                />
              </div>
            )}

            {/* CARD BODY */}
            <div className="p-5">
              <h3 className="font-semibold text-slate-800">
                {m.title}
              </h3>

              <p className="text-sm text-slate-500 mb-1">
                Subject: {m.subject}
              </p>

              <p className="text-sm text-slate-500 mb-4">
                Instructor: <span className="font-medium">{m.teacher}</span>
              </p>

              <div className="flex justify-between items-center">
                <span
                  className={`text-xs px-3 py-1 rounded-full font-medium
                    ${
                      m.type === "PDF"
                        ? "bg-red-100 text-red-600"
                        : m.type === "Video"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-green-100 text-green-600"
                    }
                  `}
                >
                  {m.type}
                </span>

                <button className="text-sm px-4 py-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                  {m.type === "Video" ? "Watch" : "Open"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
