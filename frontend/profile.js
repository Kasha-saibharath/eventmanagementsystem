document.addEventListener("DOMContentLoaded", () => {
  const email = sessionStorage.getItem("userEmail");
  if (!email) {
    window.location.href = "login.html";
    return;
  }

  fetch(`http://localhost:8080/api/user/${email}`)
    .then(res => res.json())
    .then(user => {
      document.getElementById("profileName").innerText = user.name;
      document.getElementById("profileEmail").innerText = user.email;
    })
    .catch(() => {
      document.getElementById("profileMsg").innerText = "Unable to load profile.";
    });
});

document.getElementById("changePasswordForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const email = sessionStorage.getItem("userEmail");
  const newPassword = document.getElementById("newPassword").value;

  fetch(`http://localhost:8080/api/user/${email}/password`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password: newPassword })
  })
    .then(res => res.text())
    .then(msg => {
      document.getElementById("profileMsg").innerText = msg;
      document.getElementById("changePasswordForm").reset();
    })
    .catch(() => {
      document.getElementById("profileMsg").innerText = "Update failed.";
    });
});

function logout() {
  sessionStorage.clear();
  window.location.href = "login.html";
}
