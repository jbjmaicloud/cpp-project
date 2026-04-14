document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".slide");
    let current = 0;

    function nextSlide() {
        slides[current].classList.remove("active");

        current++;
        if (current >= slides.length) {
            current = 0;
        }

        slides[current].classList.add("active");
    }

    setInterval(nextSlide, 5000); // 5 seconds

});

const fadeElements = document.querySelectorAll(".fade-in");

function revealOnScroll() {
    fadeElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

// Scroll Reveal Animation
document.addEventListener("DOMContentLoaded", function () {

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll(".reveal").forEach(el => {
        observer.observe(el);
    });

});

document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".faq-question").forEach(item => {
        item.addEventListener("click", () => {

            const parent = item.parentElement;

            document.querySelectorAll(".faq-item").forEach(faq => {
                if (faq !== parent) {
                    faq.classList.remove("active");
                }
            });

            parent.classList.toggle("active");
        });
    });

});

document.addEventListener("DOMContentLoaded", function() {

    const form = document.getElementById("premiumForm");

    if (!form) return; // stop if form not found

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        var name = document.getElementById("name").value.trim();
        var email = document.getElementById("email").value.trim();
        var phone = document.getElementById("phone").value.trim();
        var message = document.getElementById("message").value.trim();

        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        var phonePattern = /^[6-9]\d{9}$/;
        var namePattern = /^[A-Za-z\s]+$/;

        if (name === "") {
            alert("Please enter your name.");
            return;
        }

        if (!namePattern.test(name)) {
            alert("Name should contain only alphabets.");
            return;
        }

        if (!emailPattern.test(email)) {
            alert("Please enter valid email.");
            return;
        }

        if (!phonePattern.test(phone)) {
            alert("Enter valid 10-digit mobile number.");
            return;
        }

        if (message === "") {
            alert("Please enter your message.");
            return;
        }

        var whatsappNumber = "919637615741";

        var text =
            "Hello CPC Photography,%0A%0A" +
            "Name: " + encodeURIComponent(name) + "%0A" +
            "Email: " + encodeURIComponent(email) + "%0A" +
            "Phone: " + encodeURIComponent(phone) + "%0A" +
            "Message: " + encodeURIComponent(message);

        window.open(
            "https://wa.me/" + whatsappNumber + "?text=" + text,
            "_blank"
        );
    });


    function showError(input, message) {
        const error = input.parentElement.querySelector(".error");
        error.innerText = message;
    }

    function clearErrors() {
        document.querySelectorAll(".error").forEach(el => el.innerText = "");
    }

    document.getElementById("phone").addEventListener("input", function() {
        this.value = this.value.replace(/\D/g, "");
    });

});



document.addEventListener("DOMContentLoaded", function () {

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");

menuToggle.addEventListener("click", () => {
    mobileMenu.classList.add("active");
});

closeMenu.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
});
});
