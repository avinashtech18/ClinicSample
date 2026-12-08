
// ========================================
// ABC CLINIC - JAVASCRIPT
// ========================================

// Enter the clinic's WhatsApp number.
// Leave empty for demonstration mode.

const clinicNumber = "";


// ========================================
// 1. MOBILE NAVIGATION
// ========================================

const menu = document.querySelector("#menu");
const links = document.querySelector("#links");

function closeMenu() {
    links.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.textContent = "☰";
}

menu.addEventListener("click", () => {

    const isOpen = links.classList.toggle("open");

    menu.setAttribute("aria-expanded", String(isOpen));

    menu.textContent = isOpen ? "✕" : "☰";

});

links.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMenu);

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


// ========================================
// 2. APPOINTMENT DATE VALIDATION
// ========================================

const date = document.querySelector("#date");
const now = new Date();

const year = now.getFullYear();

const month = String(now.getMonth() + 1)
    .padStart(2, "0");

const day = String(now.getDate())
    .padStart(2, "0");

date.min = `${year}-${month}-${day}`;


// ========================================
// 3. WHATSAPP FUNCTION
// ========================================

const status = document.querySelector("#status");

function whatsapp(message) {

    const url = `https://wa.me/${clinicNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");

}


// ========================================
// 4. APPOINTMENT BOOKING
// ========================================

const form = document.querySelector("#form");

form.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.querySelector("#name")
        .value.trim();

    const phone = document.querySelector("#phone")
        .value.trim();

    const session = document.querySelector("#session")
        .value;

    const selectedDate = new Date(
        date.value + "T00:00:00"
    );

    const selectedDay = selectedDate.getDay();


    // Validate patient name

    if (!name) {

        status.textContent = "Please enter your name.";

        return;
    }


    // Validate mobile number

    if (!/^[0-9]{10}$/.test(phone)) {

        status.textContent =
            "Please enter a valid 10-digit mobile number.";

        return;
    }


    // Validate appointment date

    if (!date.value || date.value < date.min) {

        status.textContent =
            "Please select a valid appointment date.";

        return;
    }


    // Validate session

    if (!session) {

        status.textContent =
            "Please select an appointment session.";

        return;
    }


    // Sunday holiday

    if (selectedDay === 0) {

        status.textContent =
            "The clinic is closed on Sunday. Please choose another date.";

        return;
    }


    // Saturday evening unavailable

    if (selectedDay === 6 && session === "Evening") {

        status.textContent =
            "Only morning appointments are available on Saturday.";

        return;
    }


    // Demonstration mode

    if (!clinicNumber) {

        status.textContent =
            "Demo successful! No information has been sent.";

        return;
    }


    // Prepare WhatsApp message

    const message =
        `Hello ABC Clinic!\n\n` +
        `I would like to request an appointment.\n\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Preferred Date: ${date.value}\n` +
        `Session: ${session}\n\n` +
        `Please confirm appointment availability.\n` +
        `Thank you!`;

    whatsapp(message);

    status.textContent =
        "Send the prepared WhatsApp message to request your appointment.";

});


// ========================================
// 5. FLOATING WHATSAPP BUTTON
// ========================================

const chat = document.querySelector("#chat");

chat.addEventListener("click", () => {

    if (!clinicNumber) {

        document.querySelector("#booking")
            .scrollIntoView({
                behavior: "smooth"
            });

        status.textContent =
            "Demo mode: WhatsApp number is not configured.";

        return;
    }

    const message =
        "Hello ABC Clinic! I would like to enquire about your medical services.";

    whatsapp(message);

});


// ========================================
// 6. AUTOMATIC COPYRIGHT YEAR
// ========================================

document.querySelector("#year").textContent =
    now.getFullYear();


// ========================================
// 7. SCROLL REVEAL ANIMATIONS
// ========================================

const animatedElements = document.querySelectorAll(
    ".cards article, .heading, .about-photo, .booking, .hero-copy"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("reveal");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    animatedElements.forEach(element => {

        observer.observe(element);

    });

}
