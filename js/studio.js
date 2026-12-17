
// =====================================
// LANIN STUDIO JAVASCRIPT
// =====================================

// Booking prices
const experiencePrices = {
    "Pottery for Two": 60,
    "Flower Arranging": 35,
    "Candle Making": 45
};

// HTML elements
const bookingForm = document.getElementById("studioBookingForm");
const experienceSelect = document.getElementById("experience");
const guestCount = document.getElementById("guestCount");
const bookingDate = document.getElementById("bookingDate");
const bookingTime = document.getElementById("bookingTime");
const bookingTotal = document.getElementById("bookingTotal");
const savedBookings = document.getElementById("savedBookings");

// Load saved bookings
let bookings = JSON.parse(localStorage.getItem("laninBookings")) || [];

// Today's date
const today = new Date();
const todayString = today.toISOString().split("T")[0];

bookingDate.min = todayString;


// =====================================
// OPENING HOURS
// =====================================

function updateStudioStatus() {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();

    const status = document.getElementById("studioStatus");
    const nextOpening = document.getElementById("nextOpening");

    const isOpenDay = day >= 4 && day <= 6 || day === 0;
    const isOpenTime = hour >= 10 && hour < 18;

    if (isOpenDay && isOpenTime) {
        status.textContent = "We are OPEN now!";
        nextOpening.textContent = "Come and visit us today.";
    } else {
        status.textContent = "We are CLOSED now.";

        if (day === 0 || day >= 4) {
            nextOpening.textContent = "Next opening time: 10:00 AM.";
        } else {
            nextOpening.textContent = "We open on Thursday at 10:00 AM.";
        }
    }
}

updateStudioStatus();


// =====================================
// SELECT EXPERIENCE
// =====================================

document.querySelectorAll(".experience-select").forEach(button => {
    button.addEventListener("click", () => {
        experienceSelect.value = button.dataset.experience;

        if (experienceSelect.value === "Pottery for Two") {
            guestCount.value = 2;
        }

        updateTotal();

        document.getElementById("bookingForm").scrollIntoView({
            behavior: "smooth"
        });
    });
});


// =====================================
// CALCULATE BOOKING TOTAL
// =====================================

function updateTotal() {
    const experience = experienceSelect.value;
    const guests = Number(guestCount.value);

    const price = experiencePrices[experience] || 0;
    const total = price * guests;

    bookingTotal.textContent = `Total: $${total.toFixed(2)}`;
}

experienceSelect.addEventListener("change", updateTotal);
guestCount.addEventListener("input", updateTotal);


// =====================================
// MESSAGE CHARACTER COUNT
// =====================================

const bookingMessageInput = document.getElementById("bookingMessage");
const messageCount = document.getElementById("messageCount");

bookingMessageInput.addEventListener("input", () => {
    messageCount.textContent = bookingMessageInput.value.length;
});


// =====================================
// FORM VALIDATION
// =====================================

function showError(id, message) {
    document.getElementById(id).textContent = message;
}

function clearErrors() {
    document.querySelectorAll(".form-error").forEach(error => {
        error.textContent = "";
    });
}

bookingForm.addEventListener("submit", event => {
    event.preventDefault();

    clearErrors();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const experience = experienceSelect.value;
    const guests = Number(guestCount.value);
    const date = bookingDate.value;
    const time = bookingTime.value;

    let valid = true;

    if (!/^[A-Za-z ]{2,}$/.test(name)) {
        showError("nameError", "Enter a valid name (at least 2 letters).");
        valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError("emailError", "Enter a valid email address.");
        valid = false;
    }

    if (phone && !/^\d{9,15}$/.test(phone)) {
        showError("phoneError", "Enter 9 to 15 digits.");
        valid = false;
    }

    if (!experience) {
        showError("experienceError", "Please select an experience.");
        valid = false;
    }

    if (!Number.isInteger(guests) || guests < 1 || guests > 6) {
        showError("guestError", "Choose between 1 and 6 guests.");
        valid = false;
    }

    if (experience === "Pottery for Two" && guests !== 2) {
        showError("guestError", "Pottery for Two requires exactly 2 guests.");
        valid = false;
    }

    if (!date) {
        showError("dateError", "Please select a date.");
        valid = false;
    } else {
        const selectedDate = new Date(date + "T00:00:00");
        const selectedDay = selectedDate.getDay();

        if (date < todayString) {
            showError("dateError", "You cannot select a past date.");
            valid = false;
        } else if (selectedDay < 4 && selectedDay !== 0) {
            showError("dateError", "Bookings are available Thursday to Sunday.");
            valid = false;
        }
    }

    if (!time) {
        showError("timeError", "Please select a time.");
        valid = false;
    }

    if (!valid) return;

    // Prevent duplicate bookings on the same date
    const duplicate = bookings.some(booking => booking.date === date);

    if (duplicate) {
        showError("dateError", "You already have a booking on this date.");
        return;
    }

    const price = experiencePrices[experience] * guests;

    const newBooking = {
        id: Date.now(),
        name,
        email,
        phone,
        experience,
        guests,
        date,
        time,
        total: price,
        message: bookingMessageInput.value.trim()
    };

    bookings.push(newBooking);

    localStorage.setItem("laninBookings", JSON.stringify(bookings));

    bookingForm.reset();

    guestCount.value = 1;
    updateTotal();

    messageCount.textContent = "0";

    document.getElementById("bookingMessageResult").textContent =
        "Your booking has been saved successfully!";

    displayBookings();
});


// =====================================
// DISPLAY SAVED BOOKINGS
// =====================================

function displayBookings() {
    if (bookings.length === 0) {
        savedBookings.innerHTML = "<p>No bookings yet.</p>";
        return;
    }

    bookings.sort((a, b) => a.date.localeCompare(b.date));

    savedBookings.innerHTML = bookings.map(booking => `
        <div class="saved-booking">
            <h3>${booking.experience}</h3>
            <p>Name: ${booking.name}</p>
            <p>Date: ${booking.date}</p>
            <p>Time: ${booking.time}</p>
            <p>Guests: ${booking.guests}</p>
            <p>Total: $${booking.total.toFixed(2)}</p>
            <button class="cancel-booking" data-id="${booking.id}">
                Cancel Booking
            </button>
        </div>
    `).join("");
}

displayBookings();


// =====================================
// CANCEL BOOKING
// =====================================

savedBookings.addEventListener("click", event => {
    if (event.target.classList.contains("cancel-booking")) {
        const id = Number(event.target.dataset.id);

        bookings = bookings.filter(booking => booking.id !== id);

        localStorage.setItem("laninBookings", JSON.stringify(bookings));

        displayBookings();
    }
});


// =====================================
// FAQ ACCORDION
// =====================================

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {
    question.addEventListener("click", () => {
        const answer = question.nextElementSibling;

        answer.classList.toggle("active");
    });
});


// Open All / Close All FAQs

const toggleAllFaq = document.getElementById("toggleAllFaq");

toggleAllFaq.addEventListener("click", () => {
    const answers = document.querySelectorAll(".faq-answer");

    const shouldOpen = [...answers].some(answer =>
        !answer.classList.contains("active")
    );

    answers.forEach(answer => {
        answer.classList.toggle("active", shouldOpen);
    });

    toggleAllFaq.textContent = shouldOpen
        ? "Close All FAQs"
        : "Open All FAQs";
});

updateTotal();
