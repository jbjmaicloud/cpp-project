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

/* Optional scroll effect */
window.addEventListener("scroll", function() {
    document.querySelector(".header")
        .classList.toggle("scrolled", window.scrollY > 50);
});

});

/* HERO SLIDER AUTO CHANGE */
document.addEventListener("DOMContentLoaded", function () {
const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function changeSlide(){
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
}

setInterval(changeSlide, 5000); 
});// Change every 5 seconds


// Scroll reveal animation
document.addEventListener("DOMContentLoaded", function () {
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll(){
    const windowHeight = window.innerHeight;

    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;

        if(elementTop < windowHeight - 100){
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
});

document.addEventListener("DOMContentLoaded", function(){

const form = document.getElementById("bookingForm");
const modal = document.getElementById("successModal");
const spinner = document.querySelector(".spinner");
const btnText = document.querySelector(".btn-text");

form.addEventListener("submit", function(e){
e.preventDefault();

let isValid = true;

// Inputs
const name = document.getElementById("name");
const phone = document.getElementById("phone");
const email = document.getElementById("email");
const date = document.getElementById("date");
const service = document.getElementById("service");

// Regex
const nameRegex = /^[A-Za-z\s]+$/;
const phoneRegex = /^[0-9]{10}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Reset
document.querySelectorAll(".error").forEach(el => el.textContent = "");
document.querySelectorAll("input, select").forEach(el => {
    el.classList.remove("valid");
    el.classList.remove("invalid");
});

// Helper functions
function setError(input, message){
    input.classList.add("invalid");
    input.parentElement.querySelector(".error").textContent = message;
    isValid = false;
}

function setSuccess(input){
    input.classList.add("valid");
}

// ========== VALIDATION ==========

// NAME
if(name.value.trim() === ""){
    setError(name, "Name is required.");
}
else if(!nameRegex.test(name.value.trim())){
    setError(name, "Only letters allowed.");
}
else{
    setSuccess(name);
}

// PHONE
if(phone.value.trim() === ""){
    setError(phone, "Phone number required.");
}
else if(!phoneRegex.test(phone.value.trim())){
    setError(phone, "Must be exactly 10 digits.");
}
else{
    setSuccess(phone);
}

// EMAIL
if(email.value.trim() === ""){
    setError(email, "Email is required.");
}
else if(!emailRegex.test(email.value.trim())){
    setError(email, "Invalid email format.");
}
else{
    setSuccess(email);
}

// DATE
const today = new Date();
today.setHours(0,0,0,0);
const selectedDate = new Date(date.value);

if(date.value === ""){
    setError(date, "Select travel date.");
}
else if(selectedDate < today){
    setError(date, "Date cannot be past.");
}
else{
    setSuccess(date);
}

// SERVICE
if(service.value === ""){
    setError(service, "Select service type.");
}
else{
    setSuccess(service);
}

// ========== IF VALID ==========
if(isValid){

    // Show spinner
    spinner.style.display = "inline-block";
    btnText.style.display = "none";

    setTimeout(() => {

        // Hide spinner
        spinner.style.display = "none";

        // Show modal
        modal.style.display = "flex";

        setTimeout(() => {

            const whatsappMessage =
`Hello CPC Drive,

Name: ${name.value}
Phone: ${phone.value}
Email: ${email.value}
Travel Date: ${date.value}
Service: ${service.value}`;

            const phoneNumber = "919637615741";

            window.location.href =
                "https://wa.me/" + phoneNumber +
                "?text=" + encodeURIComponent(whatsappMessage);

        }, 1500);

    }, 1000);
}

});

});


document.addEventListener("DOMContentLoaded", function(){
const serviceSelect = document.getElementById("service");

serviceSelect.addEventListener("change", function(){
    if(this.value !== ""){
        this.classList.add("has-value");
    } else {
        this.classList.remove("has-value");
    }
});
});

/* SCROLL REVEAL */
document.addEventListener("DOMContentLoaded", function(){
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const revealPoint = 100;

        if(elementTop < windowHeight - revealPoint){
            el.classList.add("active");
        }
    });
});
});