// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

function setMenuOpen(isOpen) {
    navLinks.classList.toggle("active", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.textContent = isOpen ? "✕" : "☰";
}

menuBtn.addEventListener("click", function () {

    setMenuOpen(!navLinks.classList.contains("active"));

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        setMenuOpen(false);

    });

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        setMenuOpen(false);
    }

});


// FAQ ACCORDION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {

    const question = item.querySelector(".faq-question");

    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", function () {

        const isOpen = item.classList.contains("active");

        // Close all FAQ items
        faqItems.forEach(function (faq) {

            faq.classList.remove("active");
            faq.querySelector(".faq-question").setAttribute("aria-expanded", "false");

            faq.querySelector(".faq-answer").style.maxHeight = null;

        });

        // Open selected FAQ
        if (!isOpen) {

            item.classList.add("active");
            question.setAttribute("aria-expanded", "true");

            answer.style.maxHeight = answer.scrollHeight + "px";

        }

    });

});


// PRICING BUTTONS

const priceButtons = document.querySelectorAll(".price-btn");
const pricingFeedback = document.getElementById("pricingFeedback");

priceButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const plan = button.dataset.plan;

        pricingFeedback.textContent = plan === "Starter"
            ? "You selected the Free plan. This demo does not create an account."
            : "You selected the " + plan + " plan. This demo does not process subscriptions.";

    });

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent = new Date().getFullYear();