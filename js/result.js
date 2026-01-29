/* ===== LOAD THEME ===== */
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

/* ===== AUTH CHECK ===== */
const user = JSON.parse(localStorage.getItem("currentUser"));
if (!user) {
    window.location.href = "index.html";
}

/* ===== SHOW SCORE ===== */
const score = localStorage.getItem("lastScore");
document.getElementById("finalScore").innerText = score;

/* ===== NAVIGATION ===== */
function goHome() {
    window.location.href = "home.html";
}

function goLeaderboard() {
    window.location.href = "leaderboard.html";
}
