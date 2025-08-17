import React from "react";

export default function QuizQuestion({ question, onAnswer }) {
  return (
    <div className="quiz-question">
      <h3>{question.question}</h3>
      {question.options.map((opt, i) => (
        <label key={i}>
          <input
            type={question.answerType === "single" ? "radio" : "checkbox"}
            name={`q-${question.id}`}
            value={opt}
            onChange={() => onAnswer(question.id, opt)}
          />
          {opt}
        </label>
      ))}
    </div>
  );
}
