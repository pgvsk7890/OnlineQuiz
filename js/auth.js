const API = "http://localhost:3000";

/* ================= LOAD THEME SAFELY ================= */
document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }
});

/* ================= REGISTER ================= */

async function register(event) {
    event.preventDefault();
    try {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (!name || !email || !password) {
            alert("All fields are required");
            return;
        }

        const res = await fetch(`${API}/users`);
        if (!res.ok) throw new Error("Server not reachable");

        const users = await res.json();

        if (users.find(u => u.email === email)) {
            alert("User already exists");
            return;
        }

        await fetch(`${API}/users`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name,
                email,
                password,
                quizTaken: false,
                score: 0
            })
        });

        alert("Registration successful. Please login.");

        window.location.href = "/index.html";

        
    } catch (err) {
        console.error(err);
        alert("Registration failed. Check server.");
    }
}


/* ================= LOGIN ================= */
async function login() {
    try {
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (!email || !password) {
            alert("Please enter email and password");
            return;
        }

        const res = await fetch(`${API}/users`);
        if (!res.ok) throw new Error("Server not reachable");

        const users = await res.json();

        const user = users.find(
            u => u.email === email && u.password === password
        );

        if (!user) {
            alert("Invalid email or password");
            return;
        }

        localStorage.setItem("currentUser", JSON.stringify(user));
        window.location.href = "home.html";
    } catch (err) {
        console.error(err);
        alert("Login failed. Check server.");
    }
}
