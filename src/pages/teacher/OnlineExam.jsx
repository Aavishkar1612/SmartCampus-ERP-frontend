import { useState } from "react"
import TeacherLayout from "../../components/TeacherLayout"
import "./OnlineExam.css"

export default function OnlineExam() {

  const [examTitle, setExamTitle] = useState("")
  const [duration, setDuration] = useState("")
  const [questions, setQuestions] = useState([])

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        question: "",
        options: ["", "", "", ""],
        answer: "",
        marks: 1,
      },
    ])
  }

  const updateQuestionText = (index, value) => {
    const updated = [...questions]
    updated[index].question = value
    setQuestions(updated)
  }

  const updateOption = (qIndex, optIndex, value) => {
    const updated = [...questions]
    updated[qIndex].options[optIndex] = value
    setQuestions(updated)
  }

  const updateAnswer = (index, value) => {
    const updated = [...questions]
    updated[index].answer = value
    setQuestions(updated)
  }

  const updateMarks = (index, value) => {
    const updated = [...questions]
    updated[index].marks = Number(value)
    setQuestions(updated)
  }

  const deleteQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index))
  }

  const publishExam = () => {
    if (!examTitle || !duration || questions.length === 0) {
      alert("Please complete exam details")
      return
    }

    for (let q of questions) {
      if (!q.question || q.options.includes("") || !q.answer) {
        alert("Please fill all question fields")
        return
      }
    }

    alert("Exam Published Successfully!")
    console.log({ examTitle, duration, questions })
  }

  const totalMarks = questions.reduce((sum, q) => sum + q.marks, 0)

  return (
    <TeacherLayout>
      <div className="exam-container">

        <h1 className="page-title">📝 Create Online Exam</h1>
        <p className="page-subtitle">
          Add multiple choice questions for online assessments
        </p>

        {/* Exam Details */}
        <div className="card">
          <input
            type="text"
            placeholder="Exam Title"
            value={examTitle}
            onChange={(e) => setExamTitle(e.target.value)}
          />

          <input
            type="number"
            placeholder="Duration (minutes)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />

          <div className="exam-summary">
            Total Questions: {questions.length} | Total Marks: {totalMarks}
          </div>
        </div>

        {/* Questions */}
        {questions.map((q, index) => (
          <div key={index} className="card question-card">

            <div className="question-header">
              <h2>Question {index + 1}</h2>
              <button onClick={() => deleteQuestion(index)}>Delete</button>
            </div>

            <input
              type="text"
              placeholder="Enter question"
              value={q.question}
              onChange={(e) =>
                updateQuestionText(index, e.target.value)
              }
            />

            <div className="options-grid">
              {q.options.map((opt, i) => (
                <input
                  key={i}
                  type="text"
                  placeholder={`Option ${i + 1}`}
                  value={opt}
                  onChange={(e) =>
                    updateOption(index, i, e.target.value)
                  }
                />
              ))}
            </div>

            <select
              value={q.answer}
              onChange={(e) => updateAnswer(index, e.target.value)}
            >
              <option value="">Select correct answer</option>
              <option value="0">Option 1</option>
              <option value="1">Option 2</option>
              <option value="2">Option 3</option>
              <option value="3">Option 4</option>
            </select>

            <input
              type="number"
              placeholder="Marks"
              value={q.marks}
              onChange={(e) => updateMarks(index, e.target.value)}
            />

          </div>
        ))}

        {/* Actions */}
        <div className="action-buttons">
          <button onClick={addQuestion} className="add-btn">
            ➕ Add Question
          </button>

          {questions.length > 0 && (
            <button onClick={publishExam} className="publish-btn">
              ✅ Publish Exam
            </button>
          )}
        </div>

      </div>
    </TeacherLayout>
  )
}