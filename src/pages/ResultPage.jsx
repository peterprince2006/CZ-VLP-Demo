import React from "react";
import { useLocation } from "react-router-dom";

export default function ResultPage() {
  const { state } = useLocation();

  if (!state) return <p>No results found</p>;

  return (
    <div>
      <h2>Results</h2>
      <p>Score: {state.score}/{state.total}</p>
      <p>XP Gained: {state.xp}</p>
    </div>
  );
}
