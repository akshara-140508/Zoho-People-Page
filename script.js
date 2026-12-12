document.addEventListener("DOMContentLoaded", function () {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {
        const question = item.querySelector(".faq-question");
        const icon = item.querySelector(".faq-icon");

        question.addEventListener("click", function () {
            const isOpen = item.classList.contains("active");

            faqItems.forEach(function (faq) {
                faq.classList.remove("active");
                faq.querySelector(".faq-question").setAttribute("aria-expanded", "false");
                faq.querySelector(".faq-icon").innerHTML = "+";
            });

            if (!isOpen) {
                item.classList.add("active");
                question.setAttribute("aria-expanded", "true");
                icon.innerHTML = "&#8722;";
            }
        });
    });
});