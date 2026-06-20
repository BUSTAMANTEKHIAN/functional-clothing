const registerForm =
document.getElementById("registerForm");


const usernameInput =
document.getElementById("username");


const emailInput =
document.getElementById("email");


const passwordInput =
document.getElementById("password");


const confirmInput =
document.getElementById("confirmPassword");



// clear after reload

usernameInput.value="";
emailInput.value="";
passwordInput.value="";
confirmInput.value="";




registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmInput.value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let exists = users.find(u => u.email === email);

    if (exists) {
        alert("Email already registered!");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    users.push({
        username,
        email,
        password
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");
    window.location.href = "login.html";
});