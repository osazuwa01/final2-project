
function openMenu() {
    document.body.classList.add("menu--open");
}

function closeMenu() {
    document.body.classList.remove("menu--open");
}

// FAQ Accordion
const faqQuestions = document.querySelectorAll(".faq__question");

faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
        const faqItem = question.closest(".faq__item");
        const faqAnswer = faqItem.querySelector(".faq__answer");
        const faqIcon = question.querySelector(".faq__icon");

        faqAnswer.classList.toggle("faq__answer--open");

        if (faqAnswer.classList.contains("faq__answer--open")) {
            faqIcon.textContent = "⌃";
        } else {
            faqIcon.textContent = "⌄";
        }
    });
});
