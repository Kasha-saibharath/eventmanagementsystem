// Add new event
document.getElementById("eventForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const event = {
    title: document.getElementById("title").value,
    description: document.getElementById("description").value,
    date: document.getElementById("date").value,
    capacity: parseInt(document.getElementById("capacity").value)
  };

  fetch("http://localhost:8080/api/admin/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(event)
  })
    .then(res => res.text())
    .then(msg => {
      document.getElementById("eventMsg").innerText = msg;
      document.getElementById("eventForm").reset();
      loadEvents();
    });
});

// Load all events
function loadEvents() {
  fetch("http://localhost:8080/api/events")
    .then(res => res.json())
    .then(events => {
      const list = document.getElementById("admin-event-list");
      list.innerHTML = "";
      events.forEach(e => {
        list.innerHTML += <div>${e.id} - ${e.title} (${e.date})</div>;
      });
    });
}

// Load all bookings
function loadBookings() {
  fetch("http://localhost:8080/api/admin/bookings")
    .then(res => res.json())
    .then(bookings => {
      const list = document.getElementById("admin-booking-list");
      list.innerHTML = "";
      bookings.forEach(b => {
        list.innerHTML += <div>${b.userEmail} booked <b>${b.eventTitle}</b> on ${b.bookingDate}</div>;
      });
    });
}

loadEvents();
loadBookings();