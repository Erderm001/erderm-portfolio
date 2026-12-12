
// EMAILJS INITIALIZATION
emailjs.init({
    publicKey: "mWSqbPD7vcjfJa8Fs",
});


// MOBILE NAVIGATION
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    navLinks.querySelectorAll("a").forEach(function(link) {
        link.addEventListener("click", function() {
            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        });
    });

    document.addEventListener("click", function(event) {
        const clickedInsideMenu = navLinks.contains(event.target);
        const clickedMenuButton = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedMenuButton) {
            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        }
    });
}


// BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function() {
        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }
    });

    backToTop.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// CONTACT FORM WITH EMAILJS
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const formFeedback = document.getElementById("formFeedback");

        if (name === "" || email === "" || message === "") {
            formFeedback.textContent = "Please fill in all fields.";
            formFeedback.style.color = "#f87171";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            formFeedback.textContent = "Please enter a valid email address.";
            formFeedback.style.color = "#f87171";
            return;
        }

        formFeedback.textContent = "Sending your message...";
        formFeedback.style.color = "#38bdf8";

        try {
            await emailjs.sendForm(
                "service_sznswfk",
                "template_2bj527h",
                contactForm
            );

            formFeedback.textContent =
                "Your message has been sent successfully!";

            formFeedback.style.color = "#4ade80";

            contactForm.reset();

        } catch (error) {
            console.error("EmailJS error:", error);

            formFeedback.textContent =
                "Sorry, your message could not be sent. Please try again.";

            formFeedback.style.color = "#f87171";
        }
    });
}

;
