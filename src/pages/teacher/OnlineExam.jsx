import { useState } from "react"
import TeacherLayout from "../../components/TeacherLayout"

export default function OnlineExam() {
  const [questions, setQuestions] = useState([])

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        question: "",
        options: ["", "", "", ""],
        answer: "",
      },
    ])
  }

  return (
    <TeacherLayout>
      <div className="space-y-6">

        {/* HEADER */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            📝 Create Online Exam
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Add multiple choice questions for online assessments
          </p>
        </div>

        {/* QUESTIONS */}
        {questions.map((q, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm space-y-4"
          >
            <h2 className="text-sm font-bold text-indigo-600">
              Question {index + 1}
            </h2>

            {/* QUESTION */}
            <input
              type="text"
              placeholder="Enter question"
              className="border border-gray-300 px-3 py-2 w-full text-sm rounded"
            />

            {/* OPTIONS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {q.options.map((_, i) => (
                <input
                  key={i}
                  type="text"
                  placeholder={`Option ${i + 1}`}
                  className="border border-gray-300 px-3 py-2 text-sm rounded"
                />
              ))}
            </div>

            {/* CORRECT ANSWER */}
            <select className="border border-gray-300 px-3 py-2 text-sm rounded w-full">
              <option value="">Select correct answer</option>
              <option>Option 1</option>
              <option>Option 2</option>
              <option>Option 3</option>
              <option>Option 4</option>
            </select>
          </div>
        ))}

        {/* ACTIONS */}
        <div className="flex gap-4">
          <button
            onClick={addQuestion}
            className="bg-indigo-600 text-white px-5 py-2 text-sm font-semibold rounded hover:bg-indigo-700 transition"
          >
            ➕ Add Question
          </button>

          {questions.length > 0 && (
            <button
              className="bg-emerald-600 text-white px-5 py-2 text-sm font-semibold rounded hover:bg-emerald-700 transition"
            >
              ✅ Publish Exam
            </button>
          )}
        </div>

      </div>
    </TeacherLayout>
  )
}
