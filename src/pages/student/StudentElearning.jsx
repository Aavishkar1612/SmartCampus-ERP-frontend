export default function StudentElearning() {
  return (
    <div className="mt-16 ml-12 mr-12 max-w-5xl space-y-12">

      {/* ===== Page Title ===== */}
      <h2 className="text-sm uppercase tracking-[0.35em] text-gray-500 text-center">
        E-Learning Portal
      </h2>

      {/* ================= Study Materials ================= */}
      <section className="bg-slate-900 border border-slate-700 rounded-lg p-6">
        <SectionTitle title="Study Materials" />

        <div className="grid grid-cols-2 gap-4 mt-4">
          <MaterialCard
            title="Mathematics Notes"
            type="PDF"
            subject="Mathematics"
          />
          <MaterialCard
            title="Science Worksheet"
            type="DOC"
            subject="Science"
          />
        </div>
      </section>

      {/* ================= Video Lectures ================= */}
      <section className="bg-slate-900 border border-slate-700 rounded-lg p-6">
        <SectionTitle title="Video Lecture" />

        <div className="mt-4 rounded-lg overflow-hidden border border-slate-700">
          <iframe
            className="w-full h-72"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="Video Lecture"
            allowFullScreen
          ></iframe>
        </div>

        <p className="text-xs text-gray-400 mt-3 text-right">
          ⏱ Duration: 45 minutes
        </p>
      </section>

      {/* ================= Quiz Section ================= */}
      <section className="bg-slate-900 border border-slate-700 rounded-lg p-6">
        <SectionTitle title="Quick Quiz" />

        <div className="mt-4 space-y-4">
          <p className="text-gray-200 font-medium">
            Q1. What is React?
          </p>

          <QuizOption text="Library" />
          <QuizOption text="Framework" />
        </div>

        <button className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition">
          Submit Answer
        </button>
      </section>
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

function MaterialCard({ title, type, subject }) {
  return (
    <div className="flex items-center justify-between bg-slate-800 border border-slate-700 rounded px-4 py-3 hover:bg-slate-700 transition cursor-pointer">
      <div>
        <p className="text-gray-200 font-medium">{title}</p>
        <p className="text-xs text-gray-400">{subject}</p>
      </div>
      <span className="text-xs bg-emerald-600 text-white px-3 py-1 rounded">
        {type}
      </span>
    </div>
  );
}

function QuizOption({ text }) {
  return (
    <button className="w-full text-left bg-slate-800 border border-slate-700 px-4 py-3 rounded hover:bg-slate-700 text-gray-200 transition">
      {text}
    </button>
  );
}
