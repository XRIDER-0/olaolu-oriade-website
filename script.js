
/* =========================================
   OLAOLU ORIADE WEBSITE
   JAVASCRIPT INTERACTIONS
========================================= */


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("navigation");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


/* =========================================
   2. COPYRIGHT YEAR
========================================= */

const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   3. APPOINTMENT DATE RESTRICTION
========================================= */

const appointmentDate = document.getElementById("appointmentDate");

if (appointmentDate) {
    const today = new Date();

    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    appointmentDate.min = localToday;
}


/* =========================================
   4. SPEECH SYSTEM
========================================= */

const speechSupported = "speechSynthesis" in window;

const stopSpeechBtn = document.getElementById("stopSpeechBtn");
const welcomeBtn = document.getElementById("welcomeBtn");

let currentUtterance = null;
let currentSpeechSource = null;

function updateSpeechControls(speaking, source = null) {
    if (stopSpeechBtn) {
        stopSpeechBtn.hidden = !speaking;
    }

    if (welcomeBtn) {
        const welcomeIsPlaying =
            speaking && source === "welcome";

        welcomeBtn.classList.toggle(
            "is-playing",
            welcomeIsPlaying
        );

        welcomeBtn.textContent = welcomeIsPlaying
            ? "⏹ Stop welcome message"
            : "▶ Listen to our welcome message";

        welcomeBtn.setAttribute(
            "aria-pressed",
            String(welcomeIsPlaying)
        );
    }
}

function stopSpeech() {
    if (!speechSupported) return;

    window.speechSynthesis.cancel();

    currentUtterance = null;
    currentSpeechSource = null;

    updateSpeechControls(false);
}

function speakText(text, rate = 0.95, source = "page") {
    if (!speechSupported) {
        alert("Sorry, your browser does not support speech playback.");
        return;
    }

    if (!text || !text.trim()) return;

    // Stop any previous speech before starting another.
    stopSpeech();

    const message = new SpeechSynthesisUtterance(text);

    message.lang = "en-NG";
    message.rate = rate;
    message.pitch = 1;
    message.volume = 1;

    const voices = window.speechSynthesis.getVoices();

    const preferredVoice =
        voices.find(voice =>
            voice.lang.toLowerCase() === "en-ng"
        ) ||
        voices.find(voice =>
            voice.lang.toLowerCase().startsWith("en-gb")
        ) ||
        voices.find(voice =>
            voice.lang.toLowerCase().startsWith("en")
        );

    if (preferredVoice) {
        message.voice = preferredVoice;
    }

    currentUtterance = message;
    currentSpeechSource = source;

    // Show stop controls immediately.
    updateSpeechControls(true, source);

    message.onstart = () => {
        if (currentUtterance === message) {
            updateSpeechControls(true, source);
        }
    };

    message.onend = () => {
        if (currentUtterance === message) {
            currentUtterance = null;
            currentSpeechSource = null;
            updateSpeechControls(false);
        }
    };

    message.onerror = () => {
        if (currentUtterance === message) {
            currentUtterance = null;
            currentSpeechSource = null;
            updateSpeechControls(false);
        }
    };

    window.speechSynthesis.speak(message);
}


/* =========================================
   5. WELCOME MESSAGE
========================================= */

const welcomeMessage = `
Welcome to Olaolu Oriade.

We are delighted to have you here.

Our practice introduces traditional herbal knowledge,
spiritual guidance, prayer and personal consultations.

Explore our website to learn about our services,
understand our approach and discover how to arrange
an in-person consultation.

If you have any questions or would like to make an enquiry,
please contact us using the information provided on this website.

Thank you for visiting Olaolu Oriade.
`;

if (welcomeBtn) {
    welcomeBtn.addEventListener("click", () => {

        // If the welcome message is already playing,
        // clicking again stops it.
        if (
            currentUtterance &&
            currentSpeechSource === "welcome"
        ) {
            stopSpeech();
            return;
        }

        // Otherwise, start the welcome message.
        speakText(welcomeMessage, 0.95, "welcome");
    });
}


/* =========================================
   6. READ ALOUD ENTIRE PAGE
========================================= */

function readEntirePage() {
    const sectionIds = [
        "home",
        "about",
        "services",
        "consultation",
        "contact"
    ];

    const pageContent = sectionIds
        .map(id => document.getElementById(id))
        .filter(section => section !== null)
        .map(section => section.innerText)
        .join(". ");

    if (pageContent.trim()) {
        speakText(pageContent, 0.95, "page");
    } else {
        alert("No page content was found to read.");
    }
}

const readPageBtn = document.getElementById("readPageBtn");

if (readPageBtn) {
    readPageBtn.addEventListener("click", readEntirePage);
}


/* =========================================
   7. STOP READING
========================================= */

if (stopSpeechBtn) {
    stopSpeechBtn.addEventListener("click", stopSpeech);
}


/* =========================================
   8. WHATSAPP APPOINTMENT REQUEST
========================================= */

const bookingForm = document.getElementById("bookingForm");
const formStatus = document.getElementById("formStatus");

if (bookingForm) {

    bookingForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!bookingForm.checkValidity()) {
            bookingForm.reportValidity();
            return;
        }

        const fullName =
            document.getElementById("fullName").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const date =
            document.getElementById("appointmentDate").value;

        const time =
            document.getElementById("appointmentTime").value;

        const message =
            document.getElementById("message").value.trim();

        const formattedDate = new Date(date + "T12:00:00")
            .toLocaleDateString("en-NG", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });

        const formattedTime = time
            ? new Date(`2000-01-01T${time}`)
                .toLocaleTimeString("en-NG", {
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true
                })
            : "Not specified";

        const whatsappMessage = `
APPOINTMENT REQUEST
Olaolu Oriade Website

Full Name: ${fullName}

Phone Number: ${phone}

Preferred Date: ${formattedDate}

Preferred Time: ${formattedTime}

What I would like to discuss:
${message || "Not specified"}

Consultation Type: In-person

Please contact me to discuss availability and confirm my appointment.

Thank you.
        `.trim();

        // TEMPORARY TEST NUMBER.
        // Change this to the client's number before handover.
        const whatsappNumber = "2348165703518";

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        if (formStatus) {
            formStatus.textContent =
                "Opening WhatsApp. Please review and send your appointment request there.";
        }

        const whatsappWindow = window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

        if (!whatsappWindow && formStatus) {
            formStatus.textContent =
                "WhatsApp could not open automatically. Please allow pop-ups and try again.";
        }

    });
}


/* =========================================
   9. NAVIGATION ACTIVE STATE
========================================= */

const navLinks = document.querySelectorAll(
    ".navigation a[href^='#']"
);

const pageSections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navLinks.forEach(link => {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {
                        link.classList.add("active");
                    }

                });

            }

        });

    }, {
        threshold: 0.25
    });

    pageSections.forEach(section => {
        observer.observe(section);
    });
}


/* =========================================
   10. ACCESSIBILITY
========================================= */

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        stopSpeech();
    }
});


/* =========================================
   11. INITIALISE WEBSITE
========================================= */

console.log("Olaolu Oriade website loaded successfully.");
