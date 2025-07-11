// Load and display events
document.addEventListener("DOMContentLoaded", () => {
  fetch("http://localhost:8080/api/events")
    .then(response => response.json())
    .then(events => {
      const eventList = document.getElementById("event-list");
      events.forEach(event => {
        const div = document.createElement("div");
        div.className = "event";
        div.innerHTML = `
          <div class="event-title">${event.title}</div>
          <div class="event-description">${event.description}</div>
          <div class="event-date">Date: ${event.date}</div>
        `;
        eventList.appendChild(div);
      });
    })
    .catch(error => console.error("Error fetching events:", error));
});

// Handle booking form submission
document.getElementById("bookingForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const bookingData = {
    name: document.getElementById("name")?.value || "User",
    email: document.getElementById("email")?.value || "user@email.com",
    eventName: document.getElementById("eventName")?.value || "",
    eventDate: document.getElementById("date").value
  };

  fetch("http://localhost:8080/api/bookings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(bookingData)
  })
    .then(response => {
      if (response.ok) {
        document.getElementById("message").innerText = "✅ Booking successful!";
        document.getElementById("message").style.color = "green";
        document.getElementById("bookingForm").reset();
      } else {
        return response.text().then(msg => {
          document.getElementById("message").innerText = `❌ Booking failed: ${msg}`;
          document.getElementById("message").style.color = "red";
        });
      }
    })
    .catch(error => {
      console.error("Booking error:", error);
      document.getElementById("message").innerText = "❌ Server error. Try again later.";
      document.getElementById("message").style.color = "red";
    });
});