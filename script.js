document.addEventListener("DOMContentLoaded", function () {
// MOBILE MENU TOGGLE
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

// ===== ACTIVE NAV LINK BASED ON PAGE =====
document.addEventListener("DOMContentLoaded", function () {

    const currentPage = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll(".nav ul li a");

    navLinks.forEach(link => {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }

        // For home page default
        if (currentPage === "" && linkPage === "index.html") {
            link.classList.add("active");
        }
    });

});

document.addEventListener("DOMContentLoaded", function(){

    const currentPath = window.location.pathname;
    const mobileLinks = document.querySelectorAll(".mobile-nav a");

    mobileLinks.forEach(link => {

        const linkPath = link.getAttribute("href");

        if(currentPath.includes(linkPath)){
            link.classList.add("active");
        }

    });

});

document.addEventListener("DOMContentLoaded", function(){
window.addEventListener("scroll", function () {

    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((element) => {

        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add("active");
        }

    });

});
});


document.addEventListener("DOMContentLoaded", function(){
const bookingType = document.getElementById("bookingType");
const serviceBox = document.getElementById("serviceBox");

bookingType.addEventListener("change", function(){

if(this.value === "Car Rental"){
serviceBox.style.display = "block";
}
else{
serviceBox.style.display = "none";
}

});
});


document.addEventListener("DOMContentLoaded", function(){

const form = document.getElementById("bookingForm");
const modal = document.getElementById("successModal");
const spinner = document.querySelector(".spinner");
const btnText = document.querySelector(".btn-text");

const bookingType = document.getElementById("bookingType");
const serviceBox = document.getElementById("serviceBox");
const service = document.getElementById("service");

/* ================= SHOW SERVICE ONLY FOR CAR ================= */

bookingType.addEventListener("change", function(){

if(this.value === "Car Rental"){
serviceBox.style.display = "block";
service.setAttribute("required", "true");
}
else{
serviceBox.style.display = "none";
service.removeAttribute("required");
service.value = "";
}

});


/* ================= FORM SUBMIT ================= */

form.addEventListener("submit", function(e){

e.preventDefault();

let isValid = true;


/* INPUTS */

const name = document.getElementById("name");
const phone = document.getElementById("phone");
const email = document.getElementById("email");
const date = document.getElementById("date");


/* REGEX */

const nameRegex = /^[A-Za-z\s]+$/;
const phoneRegex = /^[0-9]{10}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


/* RESET */

document.querySelectorAll(".error").forEach(el => el.textContent = "");

document.querySelectorAll("input, select").forEach(el => {

el.classList.remove("valid");
el.classList.remove("invalid");

});


/* HELPER FUNCTIONS */

function setError(input, message){

input.classList.add("invalid");

input.parentElement.querySelector(".error").textContent = message;

isValid = false;

}

function setSuccess(input){

input.classList.add("valid");

}


/* ================= VALIDATION ================= */


/* NAME */

if(name.value.trim() === ""){

setError(name,"Name is required.");

}

else if(!nameRegex.test(name.value.trim())){

setError(name,"Only letters allowed.");

}

else{

setSuccess(name);

}


/* PHONE */

if(phone.value.trim() === ""){

setError(phone,"Phone number required.");

}

else if(!phoneRegex.test(phone.value.trim())){

setError(phone,"Must be exactly 10 digits.");

}

else{

setSuccess(phone);

}


/* EMAIL */

if(email.value.trim() === ""){

setError(email,"Email is required.");

}

else if(!emailRegex.test(email.value.trim())){

setError(email,"Invalid email format.");

}

else{

setSuccess(email);

}


/* BOOKING TYPE */

if(bookingType.value === ""){

setError(bookingType,"Select booking type.");

}

else{

setSuccess(bookingType);

}


/* DATE */

const today = new Date();
today.setHours(0,0,0,0);

const selectedDate = new Date(date.value);

if(date.value === ""){

setError(date,"Select booking date.");

}

else if(selectedDate < today){

setError(date,"Date cannot be past.");

}

else{

setSuccess(date);

}


/* SERVICE VALIDATION (ONLY FOR CAR RENTAL) */

if(bookingType.value === "Car Rental"){

if(service.value === ""){

setError(service,"Select service type.");

}

else{

setSuccess(service);

}

}


/* ================= IF VALID ================= */

if(isValid){

spinner.style.display = "inline-block";

btnText.style.display = "none";


setTimeout(()=>{

spinner.style.display = "none";

modal.style.display = "flex";


setTimeout(()=>{


const whatsappMessage =
`Hello CPC Team,

Booking Type: ${bookingType.value}

Name: ${name.value}
Phone: ${phone.value}
Email: ${email.value}
Date: ${date.value}
Service: ${service.value || "Photography Booking"}`;


const phoneNumber = "919637615741";


window.location.href =
"https://wa.me/" + phoneNumber +
"?text=" + encodeURIComponent(whatsappMessage);


},1500);

},1000);

}

});

});