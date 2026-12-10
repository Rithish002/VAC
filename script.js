
// Sample Event Data

const events = [
    {
        id: 1,
        name: "Coding Competition",
        category: "Technical",
        date: "2027-01-15",
        venue: "Computer Lab",
        description: "Participate in an exciting programming competition."
    },
    {
        id: 2,
        name: "Cultural Fest",
        category: "Cultural",
        date: "2027-01-20",
        venue: "College Auditorium",
        description: "Enjoy music, dance and cultural performances."
    },
    {
        id: 3,
        name: "Cricket Tournament",
        category: "Sports",
        date: "2027-01-25",
        venue: "College Ground",
        description: "Show your cricket skills and compete with teams."
    },
    {
        id: 4,
        name: "Web Development Workshop",
        category: "Workshop",
        date: "2027-02-05",
        venue: "Seminar Hall",
        description: "Learn HTML, CSS and JavaScript basics."
    }
];

let selectedEvent = null;

// Display Events

function displayEvents(data) {
    const eventList = document.getElementById("eventList");

    eventList.innerHTML = "";

    if (data.length === 0) {
        eventList.innerHTML = "<p>No events found.</p>";
        return;
    }

    data.forEach(event => {
        eventList.innerHTML += `
            <div class="event-card">
                <h3>${event.name}</h3>
                <p><b>Category:</b> ${event.category}</p>
                <p><b>Date:</b> ${event.date}</p>
                <p><b>Venue:</b> ${event.venue}</p>
                <button onclick="viewEvent(${event.id})">
                    View Details
                </button>
            </div>
        `;
    });
}

// Search and Filter Events

function filterEvents() {
    const search = document.getElementById("search")
        .value.toLowerCase();

    const category = document.getElementById("category").value;

    const filtered = events.filter(event => {
        const matchesSearch = event.name.toLowerCase()
            .includes(search);

        const matchesCategory =
            category === "All" || event.category === category;

        return matchesSearch && matchesCategory;
    });

    displayEvents(filtered);
}

document.getElementById("search")
    .addEventListener("input", filterEvents);

document.getElementById("category")
    .addEventListener("change", filterEvents);

// View Event Details

function viewEvent(id) {
    selectedEvent = events.find(event => event.id === id);

    document.getElementById("eventTitle").textContent =
        selectedEvent.name;

    document.getElementById("eventDescription").textContent =
        selectedEvent.description;

    document.getElementById("eventDate").textContent =
        "Date: " + selectedEvent.date;

    document.getElementById("eventVenue").textContent =
        "Venue: " + selectedEvent.venue;

    document.getElementById("eventModal").style.display = "flex";
}

// Close Details

function closeModal() {
    document.getElementById("eventModal").style.display = "none";
}

// Get Existing Registrations

function getRegistrations() {
    return JSON.parse(localStorage.getItem("registrations")) || [];
}

// Submit Registration

document.getElementById("registrationForm")
    .addEventListener("submit", function(e) {

    e.preventDefault();

    const registrations = getRegistrations();

    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const studentId = document.getElementById("studentId").value.trim();

    const alreadyRegistered = registrations.some(reg =>
        reg.eventId === selectedEvent.id &&
        reg.studentId.toLowerCase() === studentId.toLowerCase()
    );

    if (alreadyRegistered) {
        alert("You are already registered for this event!");
        return;
    }

    const registration = {
        eventId: selectedEvent.id,
        eventName: selectedEvent.name,
        studentName: name,
        email: email,
        studentId: studentId
    };

    registrations.push(registration);

    localStorage.setItem(
        "registrations",
        JSON.stringify(registrations)
    );

    alert("Registration Successful!");

    this.reset();
    closeModal();
    displayRegistrations();
});

// Display Registrations

function displayRegistrations() {
    const list = document.getElementById("registrationList");

    const registrations = getRegistrations();

    list.innerHTML = "";

    if (registrations.length === 0) {
        list.innerHTML = "<p>No registrations yet.</p>";
        return;
    }

    registrations.forEach(reg => {
        list.innerHTML += `
            <div class="registration-card">
                <h3>${reg.eventName}</h3>
                <p><b>Name:</b> ${reg.studentName}</p>
                <p><b>Email:</b> ${reg.email}</p>
                <p><b>College ID:</b> ${reg.studentId}</p>
            </div>
        `;
    });
}

// Initial Display

displayEvents(events);
displayRegistrations();
