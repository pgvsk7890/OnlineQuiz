const API = "http://localhost:3000";

/* ===== LOAD THEME ===== */
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

/* ===== AUTH CHECK ===== */
const storedUser = JSON.parse(localStorage.getItem("currentUser"));
if (!storedUser) {
    window.location.href = "index.html";
}

/* ===== FETCH LATEST USER FROM BACKEND ===== */
fetch(`${API}/users/${storedUser.id}`)
    .then(res => res.json())
    .then(user => {
        localStorage.setItem("currentUser", JSON.stringify(user));
        renderHome(user);
    })
    .catch(() => {
        alert("Failed to load user data");
        window.location.href = "index.html";
    });

function renderHome(user) {
    document.getElementById("username").innerText = user.name;
    document.getElementById("useremail").innerText = user.email;

    const quizStatus = document.getElementById("quizStatus");
    const scoreBox = document.getElementById("scoreBox");
    const startBtn = document.getElementById("startBtn");
    const instructionsBox = document.getElementById("instructionsBox");

    if (user.quizTaken) {
        /* ===== QUIZ COMPLETED ===== */
        quizStatus.innerText = "✅ You have already completed the test";
        quizStatus.style.color = "green";

        scoreBox.innerHTML = `<strong>Your Score:</strong> ${user.score}`;

        startBtn.disabled = true;
        startBtn.innerText = "Test Completed";
        startBtn.style.opacity = "0.6";

        instructionsBox.style.display = "none";
    } else {
        /* ===== QUIZ NOT ATTEMPTED ===== */
        quizStatus.innerText = "📝 Test not attempted yet";
        quizStatus.style.color = "orange";

        scoreBox.innerHTML = "";

        startBtn.disabled = false;
        startBtn.innerText = "Start Quiz";
        startBtn.style.opacity = "1";

        instructionsBox.style.display = "block";
    }
}

/* ===== ACTIONS ===== */
function startQuiz() {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (user.quizTaken) return;

    localStorage.setItem("quizStarted", "true");
    window.location.href = "quiz.html";
}

function goLeaderboard() {
    window.location.href = "leaderboard.html";
}

function logout() {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("quizStarted");
    window.location.href = "index.html";
}

function toggleTheme() {
    document.body.classList.toggle("dark");
    const theme = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", theme);
}
