// REGISTER USER
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let fullname = document.getElementById("fullname").value;
        let email = document.getElementById("email").value;
        let username = document.getElementById("username").value;
        let password = document.getElementById("password").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        // check if username already exists
        let exists = users.some(u => u.username === username);
        if (exists) {
            alert("Username already taken. Choose another.");
            return;
        }

        users.push({
            fullname,
            email,
            username,
            password,
            role: "voter"
        });

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration successful! You can now log in.");
        window.location.href = "login.html";
    });
}
