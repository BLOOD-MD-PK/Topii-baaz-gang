let currentQuestion = 0;

function loadQuestion() {
  const qData = friendQuestions[currentQuestion];
  const qText = document.getElementById("questionText");
  const btnContainer = document.getElementById("btnContainer");

  qText.innerHTML = qData.q;
  btnContainer.innerHTML = "";

  if (qData.type === "prank") {
    btnContainer.innerHTML = `
      <button class="btn btn-yes" onclick="nextQuestion()">Haan Bhai! 😂</button>
      <button class="btn btn-no" id="noBtn" onmouseover="moveButton()" onclick="moveButton()">Nahi Re! 🤥</button>
    `;
    const noBtn = document.getElementById("noBtn");
    noBtn.style.position = "relative";
  } else {
    qData.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.className = "btn btn-yes";
      btn.innerText = opt;
      btn.onclick = nextQuestion;
      btnContainer.appendChild(btn);
    });
  }
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < friendQuestions.length) {
    loadQuestion();
  } else {
    document.getElementById("quizContainer").style.display = "none";
    document.getElementById("resultBox").style.display = "block";
    if (typeof playVictorySound === 'function') {
      playVictorySound();
    }
  }
}

// Start
loadQuestion();
