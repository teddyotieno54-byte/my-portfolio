// Typing Effect

if (document.querySelector("#typing")) {
    new Typed("#typing", {
        strings: [
            "Computer Science Student",
            "Web Developer",
            "Network Engineer",
            "Cybersecurity Enthusiast"
        ],
        typeSpeed: 60,
        backSpeed: 40,
        loop: true
    });
}

// Back To Top Button

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", () => {

        topBtn.style.display =
            window.scrollY > 300 ? "block" : "none";

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

/* =============================
   DARK MODE
============================= */

const toggle = document.getElementById("theme-toggle");

if (toggle) {

    toggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if(document.body.classList.contains("dark-mode")){

            localStorage.setItem("theme","dark");
            toggle.innerHTML='<i class="bi bi-sun-fill"></i>';

        }else{

            localStorage.setItem("theme","light");
            toggle.innerHTML='<i class="bi bi-moon-stars-fill"></i>';

        }

    });

    if(localStorage.getItem("theme")==="dark"){

        document.body.classList.add("dark-mode");
        toggle.innerHTML='<i class="bi bi-sun-fill"></i>';

    }

}
AOS.init({
    duration:1000,
    once:true
});
window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        },500);

    }

});
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

// ===========================
// EMAILJS CONTACT FORM
// ===========================

// Initialize EmailJS
emailjs.init({
    publicKey: "WPdkn7BeYeLg-Id4g",
});

const form = document.getElementById("contactForm");
const sendBtn = document.getElementById("sendBtn");
const sendSpinner = document.getElementById("sendSpinner");
const sendBtnIcon = document.getElementById("sendBtnIcon");
const sendBtnText = document.getElementById("sendBtnText");

if (form && sendBtn && sendSpinner && sendBtnIcon && sendBtnText) {
    form.addEventListener("submit", function (e) {

    e.preventDefault();

    sendSpinner.classList.remove("d-none");
    sendBtnIcon.classList.add("d-none");
    sendBtnText.textContent = "Sending...";
    sendBtn.disabled = true;

    emailjs.sendForm(
        "service_uo4rtus",
        "template_v88d0oj",
        this
    )

    .then(() => {

        const successToast = new bootstrap.Toast(
    document.getElementById("successToast")
);

successToast.show();

        form.reset();

        sendSpinner.classList.add("d-none");
        sendBtnIcon.classList.remove("d-none");
        sendBtnText.textContent = "Send Message";
        sendBtn.disabled = false;

    })

    .catch((error) => {

        const errorToast = new bootstrap.Toast(
    document.getElementById("errorToast")
);

errorToast.show();
        console.log(error);

        sendSpinner.classList.add("d-none");
        sendBtnIcon.classList.remove("d-none");
        sendBtnText.textContent = "Send Message";
        sendBtn.disabled = false;

    });

    });
} else {
    console.error("EmailJS form or send button not found. Check that #contactForm and #sendBtn exist in the HTML.");
}