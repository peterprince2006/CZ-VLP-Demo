const BASE_URL = "http://localhost:5000"; // change when backend deployed

export async function fetchQuiz(id) {
  const res = await fetch(`${BASE_URL}/quiz/${id}`);
  return res.json();
}

export async function submitQuiz(id, answers) {
  const res = await fetch(`${BASE_URL}/quiz/${id}/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ answers })
  });
  return res.json();
}
