

// ==================================
// SMART CANTEEN LOGIN & REGISTRATION
// ==================================

// SHOW REGISTRATION
function showRegister() {
    document.getElementById("loginSection").hidden = true;
    document.getElementById("registerSection").hidden = false;
}

// SHOW LOGIN
function showLogin() {
    document.getElementById("registerSection").hidden = true;
    document.getElementById("loginSection").hidden = false;
}

// REGISTER NEW CUSTOMER
function registerUser() {

    const name = document.getElementById("registerName").value.trim();
    const registerNumber = document.getElementById("registerNumber").value.trim();
    const username = document.getElementById("registerUsername").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("registerMessage");

    if (password.length < 6) {
        message.textContent = "Password must contain at least 6 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        return;
    }

    let users = JSON.parse(localStorage.getItem("canteenUsers") || "[]");

    if (users.some(user =>
        user.username.toLowerCase() === username.toLowerCase()
    )) {
        message.textContent = "Username already exists!";
        return;
    }

    if (users.some(user =>
        user.registerNumber.toLowerCase() === registerNumber.toLowerCase()
    )) {
        message.textContent = "Register number already exists!";
        return;
    }

    users.push({
        name,
        registerNumber,
        username,
        password
    });

    localStorage.setItem("canteenUsers", JSON.stringify(users));

    message.style.color = "green";
    message.textContent = "Account created successfully! Please login.";

    document.getElementById("registerName").value = "";
    document.getElementById("registerNumber").value = "";
    document.getElementById("registerUsername").value = "";
    document.getElementById("registerPassword").value = "";
    document.getElementById("confirmPassword").value = "";

    setTimeout(showLogin, 1500);
}

// LOGIN USER
function loginUser() {

    const role = document.getElementById("loginRole").value;
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    message.style.color = "red";

    // ADMIN LOGIN
    if (role === "admin" &&
        username === "admin" &&
        password === "admin123") {

        localStorage.setItem("loggedInUser", JSON.stringify({
            username: username,
            role: "admin"
        }));

        window.location.href = "dashboard.html";
        return;
    }

    // DEMO CUSTOMER LOGIN
    if (role === "customer" &&
        username === "customer" &&
        password === "customer123") {

        localStorage.setItem("loggedInUser", JSON.stringify({
            username: username,
            name: "Demo Customer",
            role: "customer"
        }));

        window.location.href = "dashboard.html";
        return;
    }

    // REGISTERED CUSTOMER LOGIN
    if (role === "customer") {

        let users = JSON.parse(localStorage.getItem("canteenUsers") || "[]");

        const validUser = users.find(user =>
            user.username.toLowerCase() === username.toLowerCase() &&
            user.password === password
        );

        if (validUser) {

            localStorage.setItem("loggedInUser", JSON.stringify({
                username: validUser.username,
                name: validUser.name,
                registerNumber: validUser.registerNumber,
                role: "customer"
            }));

            window.location.href = "dashboard.html";
            return;
        }
    }

    message.textContent = "Invalid Username or Password!";
}
