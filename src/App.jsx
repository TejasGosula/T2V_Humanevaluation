import React, { useState } from "react";
import prompts from "./data/questions.json";
import "bootstrap/dist/css/bootstrap.min.css";

const VideoEvaluationApp = () => {
  const [data, setData] = useState(prompts);

  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const currentPrompt = data[currentPromptIndex];

  const allQuestions = Object.entries(currentPrompt.evaluation_questions).flatMap(
    ([category, questions]) => questions.map((q) => ({ ...q, category }))
  );

  const currentQuestion = allQuestions[currentQuestionIndex];
  const totalQuestions = allQuestions.length;

  const handleAnswer = (answer) => {
    const newData = [...data];
    const category = currentQuestion.category;
    const q = newData[currentPromptIndex].evaluation_questions[category].find(
      (x) => x.question_id === currentQuestion.question_id
    );
    q.answer = answer;
    setData(newData);
  };

  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "evaluation_results.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Video Evaluation</h2>
        <button className="btn btn-success" onClick={downloadJSON}>Download Results</button>
      </div>

      {/* Prompt Navigation */}
      <div className="card p-3 mb-4">
        <div className="d-flex justify-content-between align-items-center">
          <button
            className="btn btn-primary"
            disabled={currentPromptIndex === 0}
            onClick={() => {
              setCurrentPromptIndex(currentPromptIndex - 1);
              setCurrentQuestionIndex(0);
            }}
          >
            ◀ Previous Prompt
          </button>

          <div className="text-center">
            <small className="text-muted">Prompt</small>
            <h5>{currentPromptIndex + 1} / {data.length}</h5>
            <small className="text-muted">{currentPrompt.prompt_id}</small>
          </div>

          <button
            className="btn btn-primary"
            disabled={currentPromptIndex === data.length - 1}
            onClick={() => {
              setCurrentPromptIndex(currentPromptIndex + 1);
              setCurrentQuestionIndex(0);
            }}
          >
            Next Prompt ▶
          </button>
        </div>
      </div>

      {/* Main Grid: Video + Questions */}
      <div className="row g-4">
        {/* Left: Video + Prompt */}
        <div className="col-lg-6">
          <div className="card p-3">
            <video
              src={"/veo3/"+currentPrompt.prompt_id+".mp4"}
              controls
              className="w-100 mb-3 rounded"
            ></video>

            <h6 className="text-muted">Prompt Text</h6>
            <p>{currentPrompt.prompt_text}</p>

            <span className="badge bg-danger">{currentPrompt.category}</span>
          </div>
        </div>

        {/* Right: Questions */}
        <div className="col-lg-6">
          <div className="card p-4">
            <div className="mb-3">
              <h6 className="text-muted">{currentQuestion.category.replace("_", " ")}</h6>
              <small className="text-muted">{currentQuestion.question_id}</small>
              <p className="mt-2 fs-4">{currentQuestion.question_text}</p>
            </div>

            {/* Answer Buttons */}
            <div className="d-flex gap-3 mb-3">
              <button
                className={`btn flex-fill ${currentQuestion.answer === "yes" ? "btn-success" : "btn-outline-success"}`}
                onClick={() => handleAnswer("yes")}
              >
                Yes
              </button>

              <button
                className={`btn flex-fill ${currentQuestion.answer === "no" ? "btn-danger" : "btn-outline-danger"}`}
                onClick={() => handleAnswer("no")}
              >
                No
              </button>
            </div>

            {/* Current answer */}
            {currentQuestion.answer && (
              <div className="alert alert-info py-2 text-center">
                Current answer: <strong>{currentQuestion.answer}</strong>
              </div>
            )}

            {/* Navigation */}
            <div className="d-flex gap-3 my-3">
              <button
                className="btn btn-secondary flex-fill"
                disabled={currentQuestionIndex === 0}
                onClick={() => setCurrentQuestionIndex(currentQuestionIndex - 1)}
              >
                ◀ Previous
              </button>

              <button
                className="btn btn-secondary flex-fill"
                disabled={currentQuestionIndex === totalQuestions - 1}
                onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
              >
                Next ▶
              </button>
            </div>

            {/* Progress Bar */}
            <div className="progress mt-3">
              <div
                className="progress-bar bg-primary"
                style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoEvaluationApp;
