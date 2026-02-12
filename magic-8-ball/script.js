const answers = [
  "Yes - definitely.",
  "It is decidedly so.",
  "Without a doubt.",
  "Reply hazy, try again.",
  "Ask again later.",
  "Better not tell you now.",
  "My sources say no.",
  "Outlook not so good.",
  "Very doubtful.",
  "No."
];

const positiveAnswers = [
  "Yes - definitely.",
  "It is decidedly so.",
  "Without a doubt."
];

const ball = document.getElementById("ball");
const answerElement = document.getElementById("answer");
const historyList = document.getElementById("history");
const questionInput = document.getElementById("question");


// ENTER KEY SUPPORT
questionInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    shakeBall();
  }
});


function shakeBall() {

  const question = questionInput.value.trim();
  if (!question) {
    alert("Please ask a question first!");
    return;
  }

  answerElement.style.opacity = 0;
  answerElement.innerText = "";

  ball.classList.add("spin");
  ball.classList.add("glow");

  setTimeout(() => {

    const randomIndex = Math.floor(Math.random() * answers.length);
    const result = answers[randomIndex];

    answerElement.innerText = result;
    answerElement.style.opacity = 1;

    saveHistory(question, result);

    if (positiveAnswers.includes(result)) {
      launchConfetti();
    }

    ball.classList.remove("spin");

  }, 1000);
}


// SAVE HISTORY
function saveHistory(question, answer) {

  let history = JSON.parse(localStorage.getItem("magicHistory")) || [];

  history.unshift({ question, answer });

  localStorage.setItem("magicHistory", JSON.stringify(history));

  displayHistory();
}

function displayHistory() {
  let history = JSON.parse(localStorage.getItem("magicHistory")) || [];

  historyList.innerHTML = "";

  history.slice(0, 10).forEach(item => {
    const li = document.createElement("li");
    li.innerText = `"${item.question}" → ${item.answer}`;
    historyList.appendChild(li);
  });
}

displayHistory();


// CONFETTI
function launchConfetti() {

  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement("div");
    confetti.style.position = "fixed";
    confetti.style.width = "8px";
    confetti.style.height = "8px";
    confetti.style.background = "hsl(" + Math.random() * 360 + ",100%,50%)";
    confetti.style.top = "0px";
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.zIndex = 9999;
    document.body.appendChild(confetti);

    let fall = setInterval(() => {
      confetti.style.top = parseInt(confetti.style.top) + 5 + "px";
      if (parseInt(confetti.style.top) > window.innerHeight) {
        clearInterval(fall);
        confetti.remove();
      }
    }, 20);
  }
}


// FLOATING PARTICLES BACKGROUND
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2;
    this.speedX = Math.random() * 1 - 0.5;
    this.speedY = Math.random() * 1 - 0.5;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
  }
  draw() {
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  for (let i = 0; i < 100; i++) {
    particlesArray.push(new Particle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particlesArray.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();


