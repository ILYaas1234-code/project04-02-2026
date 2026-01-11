let events = [];

function addEvent() {
  const title = document.getElementById("title").value;
  const dateTime = document.getElementById("dateTime").value;
  const category = document.getElementById("category").value;
  const repeat = document.getElementById("repeat").value;

  if (title === "" || dateTime === "") {
    alert("Fadlan buuxi dhammaan meelaha");
    return;
  }

  const event = {
    id: Date.now(),
    title: title,
    dateTime: new Date(dateTime),
    category: category,
    repeat: repeat
  };

  events.push(event);
  renderEvents();
  scheduleReminder(event);

  document.getElementById("title").value = "";
  document.getElementById("dateTime").value = "";
}

function renderEvents() {
  const container = document.getElementById("events");
  container.innerHTML = "";

  events.forEach(event => {
    const div = document.createElement("div");
    div.className = `event ${event.category}`;

    div.innerHTML = `
      <strong>${event.title}</strong><br>
      ${event.dateTime.toLocaleString()}<br>
      Repeat: ${event.repeat}
      <button onclick="deleteEvent(${event.id})">X</button>
    `;

    container.appendChild(div);
  });
}

function deleteEvent(id) {
  events = events.filter(event => event.id !== id);
  renderEvents();
}

function scheduleReminder(event) {
  const now = new Date();
  const diff = event.dateTime - now;

  if (diff > 0) {
    setTimeout(() => {
      alert("🔔 Reminder: " + event.title);

      if (event.repeat === "daily") {
        event.dateTime.setDate(event.dateTime.getDate() + 1);
        scheduleReminder(event);
      }

      if (event.repeat === "weekly") {
        event.dateTime.setDate(event.dateTime.getDate() + 7);
        scheduleReminder(event);
      }

      renderEvents();
    }, diff);
  }
}