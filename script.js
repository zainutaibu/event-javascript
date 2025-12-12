function submitSurvey() {
  const answers = [
    document.querySelector('input[name="q1"]:checked'),
    document.querySelector('input[name="q2"]:checked'),
    document.querySelector('input[name="q3"]:checked')
  ];

  if (answers.includes(null)) {
    alert("Please answer all questions!");
    return;
  }

  let score = 0;
  if (answers[0].value === "No") score++;
  if (answers[1].value === "Yes") score++;
  if (answers[2].value === "Yes") score++;

  const result = document.getElementById("result");

  if (score === 3) {
    result.textContent = "Great! You have good cybersecurity habits.";
  } else if (score === 2) {
    result.textContent = "Not bad, but there's room to improve.";
  } else {
    result.textContent = "You need to be more aware of online threats!";
  }
}

