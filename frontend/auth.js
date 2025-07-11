// Register handler
document.getElementById("registerForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const user = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  fetch("http://localhost:8080/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  })
    .then(res => res.text())
    .then(msg => {
      document.getElementById("registerMsg").innerText = msg;
      document.getElementById("registerForm").reset();

      // ✅ Redirect to login page if registration is successful
      if (msg.toLowerCase().includes("success")) {
        setTimeout(() => {
          window.location.href = "login.html";
        }, 1500); // optional delay to show success message
      }
    })
    .catch(() => {
      document.getElementById("registerMsg").innerText = "Error occurred. Try again.";
    });
});

// Login handler
document.getElementById("loginForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  fetch("http://localhost:8080/api/auth/login", {
    method: "POST",
    headers: {
      Authorization: "Basic " + btoa(email + ":" + password)
    }
  })
    .then(res => {
      if (res.ok) {
        sessionStorage.setItem("userRole", role);
        sessionStorage.setItem("userEmail", email);
        window.location.href = role === "admin" ? "admin.html" : "dashboard.html";
      } else {
        document.getElementById("loginMsg").innerText = "Invalid credentials.";
      }
    })
    .catch(() => {
      document.getElementById("loginMsg").innerText = "Login failed. Try again.";
    });
});

// Common logout function
function logout() {
  sessionStorage.clear();
  window.location.href = "login.html";
}
