import { useState } from "react"

export default function TeacherElearning() {
  const [videoLink, setVideoLink] = useState("")

  return (
    <div className="space-y-6">
      
      {/* PAGE TITLE */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          🎥 E-Learning Management
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Upload materials, manage videos and create quizzes
        </p>
      </div>

      {/* GRID LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Upload Materials */}
        <div className="bg-white p-5 rounded-xl shadow border">
          <h2 className="font-semibold text-gray-700 mb-4">
            📄 Upload Study Material
          </h2>

          <input
            type="file"
            className="block w-full text-sm text-gray-600
                       file:mr-4 file:py-2 file:px-4
                       file:rounded file:border-0
                       file:bg-indigo-50 file:text-indigo-700
                       hover:file:bg-indigo-100 mb-4"
          />

          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-md transition">
            Upload Material
          </button>
        </div>

        {/* Add Video */}
        <div className="bg-white p-5 rounded-xl shadow border">
          <h2 className="font-semibold text-gray-700 mb-4">
            ▶️ Add Video Lecture
          </h2>

          <input
            type="text"
            placeholder="Paste YouTube / Zoom link"
            value={videoLink}
            onChange={(e) => setVideoLink(e.target.value)}
            className="border p-2 w-full mb-4 rounded focus:ring-2 focus:ring-green-500 outline-none"
          />

          <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-md transition">
            Save Video
          </button>
        </div>
      </div>

      {/* QUIZ CREATION */}
      <div className="bg-white p-6 rounded-xl shadow border">
        <h2 className="font-semibold text-gray-700 mb-4">
          🧠 Create Quiz
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Question"
            className="border p-2 rounded focus:ring-2 focus:ring-purple-500 outline-none md:col-span-2"
          />
          <input
            type="text"
            placeholder="Option A"
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Option B"
            className="border p-2 rounded"
          />
        </div>

        <button className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-md transition">
          ➕ Add Question
        </button>
      </div>
    </div>
  )
}
