const API = "http://localhost:3000";

/* ===== AUTH + BLOCK REATTEMPT ===== */
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (!currentUser) {
    window.location.href = "index.html";
}
if (currentUser.quizTaken) {
    alert("You have already completed the test.");
    window.location.href = "result.html";
}

/* ===== QUIZ STATE ===== */
let questions = [];
let currentQuestion = 0;
let selectedAnswer = null;
let score = 0;
let timeLeft = 20;
let timerInterval = null;
let testSubmitted = false;

/* ===== TAB SWITCH → AUTO SUBMIT ===== */
document.addEventListener("visibilitychange", () => {
    if (document.hidden && !testSubmitted) {
        alert("⚠️ Tab switch detected!\nYour test will be submitted.");
        submitTest();
    }
});

/* ===== WARN ON REFRESH ===== */
window.addEventListener("beforeunload", (e) => {
    if (!testSubmitted) {
        e.preventDefault();
        e.returnValue = "Refreshing will submit the test.";
    }
});

/* ===== FETCH QUESTIONS ===== */
fetch("https://raw.githubusercontent.com/oggunagavardhan/quizjapi/main/questions.json")
    .then(res => res.json())
    .then(data => {
        questions = data;
        loadQuestion();
        startTimer();
    })
    .catch(() => alert("Failed to load questions"));

/* ===== LOAD QUESTION ===== */
function loadQuestion() {
    selectedAnswer = null;

    const q = questions[currentQuestion];

    document.getElementById("qno").innerText =
        `Question ${currentQuestion + 1} / ${questions.length}`;
    document.getElementById("question").innerText = q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.className = "btn";
        btn.innerText = opt;
        btn.onclick = () => selectAnswer(index);
        optionsDiv.appendChild(btn);
    });

    document.getElementById("nextBtn").disabled = true;
}

/* ===== TIMER ===== */
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 20;
    document.getElementById("timer").innerText = `⏱️ ${timeLeft}`;

    timerInterval = setInterval(() => {
        if (testSubmitted) return;

        timeLeft--;
        document.getElementById("timer").innerText = `⏱️ ${timeLeft}`;

        if (timeLeft === 0) {
            clearInterval(timerInterval);
            nextQuestion();
        }
    }, 1000);
}

/* ===== SELECT OPTION ===== */
function selectAnswer(index) {
    selectedAnswer = index;

    document.querySelectorAll("#options button").forEach((btn, i) => {
        btn.classList.remove("selected");
        if (i === index) btn.classList.add("selected");
    });

    document.getElementById("nextBtn").disabled = false;
}

/* ===== NEXT QUESTION ===== */
function nextQuestion() {
    clearInterval(timerInterval);

    if (
        selectedAnswer !== null &&
        selectedAnswer === questions[currentQuestion].answer
    ) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
        startTimer();
    } else {
        submitTest();
    }
}

/* ===== SUBMIT TEST (BACKEND + LOCK) ===== */
async function submitTest() {
    if (testSubmitted) return;
    testSubmitted = true;
    clearInterval(timerInterval);

    // Update backend
    await fetch(`${API}/users/${currentUser.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            quizTaken: true,
            score: score
        })
    });

    // Update local user
    currentUser.quizTaken = true;
    currentUser.score = score;
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    // Save result
    localStorage.setItem("finalScore", score);
    localStorage.setItem("totalQuestions", questions.length);

    window.location.href = "result.html";
}
