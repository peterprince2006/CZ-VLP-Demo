import React, { useEffect, useState } from "react";
import { fetchQuiz, submitQuiz } from "../services/api";
import QuizQuestion from "../components/QuizQuestion";
import { useNavigate } from "react-router-dom";

export default function QuizPage() {
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(60);
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuiz(1).then(setQuiz); // Load quiz ID=1 for now
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  function handleAnswer(qid, answer) {
    setAnswers(prev => ({ ...prev, [qid]: answer }));
  }

  async function handleSubmit() {
    const result = await submitQuiz(1, answers);
    navigate("/result", { state: result });
  }

  if (!quiz) return <p>Loading quiz...</p>;

  return (
    <div>
      <h2>Quiz</h2>
      <p>Time Left: {timeLeft}s</p>
      {quiz.questions.map(q => (
        <QuizQuestion key={q.id} question={q} onAnswer={handleAnswer} />
      ))}
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}
