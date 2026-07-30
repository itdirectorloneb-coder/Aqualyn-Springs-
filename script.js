/*==========================================
    AQUALYN PORTAL
==========================================*/
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
            setTimeout(() => {
                loader.style.display = "none";
            }, 800);
        }, 2500);
    }
});

const scrollTopBtn = document.getElementById("scrollTop");
const scrollBottomBtn = document.getElementById("scrollBottom");

window.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY;
    const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollPosition > 400) {
        scrollTopBtn.style.opacity = "1";
        scrollTopBtn.style.visibility = "visible";
    } else {
        scrollTopBtn.style.opacity = "0";
        scrollTopBtn.style.visibility = "hidden";
    }
    if (scrollPosition > pageHeight - 500) {
        scrollBottomBtn.style.opacity = "0";
        scrollBottomBtn.style.visibility = "hidden";
    } else {
        scrollBottomBtn.style.opacity = "1";
        scrollBottomBtn.style.visibility = "visible";
    }
});

/* Scroll Buttons */
scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
scrollBottomBtn.addEventListener("click", () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
});

/* Fade In Sections */
const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("fade-up");
        }
    });
}, { threshold: 0.2 });
sections.forEach(section => { observer.observe(section); });

/* Time Greeting */
function updateGreeting() {
    const greeting = document.getElementById("greeting");
    if (!greeting) return;
    const hour = new Date().getHours();
    let message = "";
    if (hour < 12) { message = "🌅 Good Morning. Welcome to Aqualyn Portal."; }
    else if (hour < 18) { message = "☀️ Good Afternoon. Welcome to Aqualyn Portal."; }
    else { message = "🌙 Good Evening. Welcome to Aqualyn Portal."; }
    greeting.textContent = message;
}
updateGreeting();

/* Live Clock & Date */
function updateClock() {
    const clock = document.getElementById("liveClock");
    if (!clock) return;
    clock.textContent = new Date().toLocaleTimeString();
}
setInterval(updateClock, 1000); updateClock();

function updateDate() {
    const date = document.getElementById("liveDate");
    if (!date) return;
    date.textContent = new Date().toDateString();
}
updateDate();

/* Button Ripple */
document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("click", function (e) {
        const ripple = document.createElement("span");
        ripple.className = "ripple";
        ripple.style.left = e.offsetX + "px";
        ripple.style.top = e.offsetY + "px";
        this.appendChild(ripple);
        setTimeout(() => { ripple.remove(); }, 600);
    });
});

/* Pause Ticker */
const ticker = document.querySelector(".ticker");
if (ticker) {
    ticker.addEventListener("mouseenter", () => { ticker.style.animationPlayState = "paused"; });
    ticker.addEventListener("mouseleave", () => { ticker.style.animationPlayState = "running"; });
}

/* Disable Right Click */
document.addEventListener("contextmenu", function (e) { e.preventDefault(); });

/* Console */
console.log("%cAQUALYN PORTAL v1.0", "font-size:22px;color:#00B4D8;font-weight:bold;");
console.log("%cDeveloped by Aqualyn Development Team", "color:#0077B6;");

/* Scroll Reveal */
const revealItems = document.querySelectorAll(".fade-up");
function revealOnScroll() {
    const trigger = window.innerHeight * 0.85;
    revealItems.forEach(item => {
        const top = item.getBoundingClientRect().top;
        if (top < trigger) { item.classList.add("show"); }
    });
}
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* Auto Carousel */
const carousel = document.querySelector(".product-carousel");
const cards = document.querySelectorAll(".product-card");
if (carousel && cards.length) {
    let current = 0;
    function rotateProducts() {
        cards.forEach(card => card.classList.remove("active"));
        cards[current].classList.add("active");
        carousel.scrollTo({ left: cards[current].offsetLeft - 25, behavior: "smooth" });
        current++; if (current >= cards.length) { current = 0; }
    }
    rotateProducts(); setInterval(rotateProducts, 5000);
}

/* ==================================================
   FIX: KILL BAD "Thank you for shopping" ALERT
   AND FORCE CHECKOUT
================================================== */
(function(){
    const badAlert = window.alert;
    window.alert = function(msg){
        if(typeof msg === 'string' && msg.toLowerCase().includes("thank you for shopping")){
            console.log("Blocked bad alert, redirecting to checkout.html");
            window.location.href = "checkout.html";
            return;
        }
        return badAlert.apply(window, arguments);
    };

    window.proceedToCheckout = function(){
        window.location.href = "checkout.html";
    };
    window.checkout = window.proceedToCheckout;

    document.addEventListener("click", function(e){
        const btn = e.target.closest("button, a");
        if(!btn) return;
        const txt = btn.textContent.trim().toLowerCase();
        if(txt.includes("proceed to checkout") || txt === "checkout"){
            e.preventDefault();
            e.stopImmediatePropagation();
            window.location.href = "checkout.html";
        }
    }, true);
})();