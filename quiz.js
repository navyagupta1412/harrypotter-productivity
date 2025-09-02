document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("quizForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const answers = new FormData(form);
    const scores = {
      gryffindor: 0,
      slytherin: 0,
      ravenclaw: 0,
      hufflepuff: 0
    };

    // Count answers
    for (let [q, house] of answers.entries()) {
      scores[house]++;
    }

    // Get house with max points
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const winningHouse = sorted[0][0];

    // Save house
    localStorage.setItem("hogwartsHouse", winningHouse);

    // Redirect
    window.location.href = "dashboard.html";
  });
});
