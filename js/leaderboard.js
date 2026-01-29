const API = "http://localhost:3000";

/* ===== LOAD THEME ===== */
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

/* ===== AUTH CHECK ===== */
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (!currentUser) {
    window.location.href = "index.html";
}

/* ===== FETCH & RENDER LEADERBOARD ===== */
fetch(`${API}/users`)
    .then(res => res.json())
    .then(users => {
        users.sort((a, b) => b.score - a.score);

        const tbody = document.getElementById("leaderboardBody");

        users.forEach((u, index) => {
            const tr = document.createElement("tr");

            if (u.id === currentUser.id) {
                tr.classList.add("current-user-row");
            }

            tr.innerHTML = `
                <td><span class="rank-badge">${index + 1}</span></td>
                <td>${u.name}</td>
                <td>${u.score}</td>
            `;

            tbody.appendChild(tr);
        });
    });

/* ===== NAV ACTIONS ===== */
function goHome() {
    window.location.href = "home.html";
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
