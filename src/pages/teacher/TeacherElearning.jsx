import { useState } from "react"
import "./TeacherElearning.css"

export default function TeacherElearning() {

  const [materials, setMaterials] = useState([])
  const [videos, setVideos] = useState([])
  const [videoLink, setVideoLink] = useState("")

  const [question, setQuestion] = useState("")
  const [optionA, setOptionA] = useState("")
  const [optionB, setOptionB] = useState("")
  const [optionC, setOptionC] = useState("")
  const [optionD, setOptionD] = useState("")
  const [correctAnswer, setCorrectAnswer] = useState("A")
  const [quizList, setQuizList] = useState([])

  /* Upload Material */
  const handleMaterialUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setMaterials([...materials, file.name])
  }

  const deleteMaterial = (index) => {
    setMaterials(materials.filter((_, i) => i !== index))
  }

  /* Add Video */
  const addVideo = () => {
    if (!videoLink.trim()) return
    setVideos([...videos, videoLink])
    setVideoLink("")
  }

  const deleteVideo = (index) => {
    setVideos(videos.filter((_, i) => i !== index))
  }

  /* Add Quiz Question */
  const addQuestion = () => {
    if (!question || !optionA || !optionB || !optionC || !optionD) {
      alert("Please fill all fields")
      return
    }

    const newQuestion = {
      question,
      options: {
        A: optionA,
        B: optionB,
        C: optionC,
        D: optionD,
      },
      correctAnswer,
    }

    setQuizList([...quizList, newQuestion])

    // Reset fields
    setQuestion("")
    setOptionA("")
    setOptionB("")
    setOptionC("")
    setOptionD("")
    setCorrectAnswer("A")
  }

  const deleteQuestion = (index) => {
    setQuizList(quizList.filter((_, i) => i !== index))
  }

  return (
    <div className="elearning-container">

      <h1 className="page-title">🎥 E-Learning Management</h1>
      <p className="page-subtitle">
        Upload materials, manage videos and create quizzes
      </p>

      <div className="grid-layout">

        {/* Upload Material */}
        <div className="card">
          <h2>📄 Upload Study Material</h2>
          <input type="file" onChange={handleMaterialUpload} />
          <ul className="list">
            {materials.map((m, i) => (
              <li key={i}>
                {m}
                <button onClick={() => deleteMaterial(i)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>

        {/* Add Video */}
        <div className="card">
          <h2>▶️ Add Video Lecture</h2>
          <input
            type="text"
            placeholder="Paste YouTube / Zoom link"
            value={videoLink}
            onChange={(e) => setVideoLink(e.target.value)}
          />
          <button onClick={addVideo}>Save Video</button>

          <ul className="list">
            {videos.map((v, i) => (
              <li key={i}>
                <a href={v} target="_blank" rel="noreferrer">
                  {v}
                </a>
                <button onClick={() => deleteVideo(i)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Quiz Section */}
      <div className="card quiz-card">
        <h2>🧠 Create Quiz</h2>

        <input
          type="text"
          placeholder="Enter Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <div className="options-grid">
          <input
            type="text"
            placeholder="Option A"
            value={optionA}
            onChange={(e) => setOptionA(e.target.value)}
          />
          <input
            type="text"
            placeholder="Option B"
            value={optionB}
            onChange={(e) => setOptionB(e.target.value)}
          />
          <input
            type="text"
            placeholder="Option C"
            value={optionC}
            onChange={(e) => setOptionC(e.target.value)}
          />
          <input
            type="text"
            placeholder="Option D"
            value={optionD}
            onChange={(e) => setOptionD(e.target.value)}
          />
        </div>

        <select
          value={correctAnswer}
          onChange={(e) => setCorrectAnswer(e.target.value)}
        >
          <option value="A">Correct Answer: A</option>
          <option value="B">Correct Answer: B</option>
          <option value="C">Correct Answer: C</option>
          <option value="D">Correct Answer: D</option>
        </select>

        <button onClick={addQuestion}>➕ Add Question</button>

        <div className="quiz-list">
          {quizList.map((q, i) => (
            <div key={i} className="quiz-item">
              <h4>{q.question}</h4>
              <p>A: {q.options.A}</p>
              <p>B: {q.options.B}</p>
              <p>C: {q.options.C}</p>
              <p>D: {q.options.D}</p>
              <strong>Correct: {q.correctAnswer}</strong>
              <button onClick={() => deleteQuestion(i)}>Delete</button>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}