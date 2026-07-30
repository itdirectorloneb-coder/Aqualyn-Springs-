// ===============================
// AQUALYN CUSTOMER DASHBOARD
// ===============================

// Greeting

const greeting = document.querySelector(".welcome-card h1");
const hour = new Date().getHours();

if (hour >= 5 && hour < 12) {

    greeting.textContent = "☀️ Good Morning!";

} else if (hour >= 12 && hour < 17) {

    greeting.textContent = "🌤️ Good Afternoon!";

} else {

    greeting.textContent = "🌙 Good Evening!";

}

// Today's Date

const today = new Date();

const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
};

const date = document.createElement("p");

date.textContent = today.toLocaleDateString("en-US", options);

date.style.marginTop = "10px";

date.style.opacity = "0.85";

document.querySelector(".welcome-card").appendChild(date);

// Welcome Animation

window.addEventListener("load", () => {

    document.querySelector(".welcome-card").animate([

        {
            opacity: 0,
            transform: "translateY(30px)"
        },

        {
            opacity: 1,
            transform: "translateY(0)"
        }

    ], {

        duration: 700,
        easing: "ease-out"

    });

});


// ===============================
// DASHBOARD BUTTONS
// ===============================

const actionCards = document.querySelectorAll(".action-card");

actionCards.forEach((card) => {

    card.addEventListener("click", () => {

        const title = card.querySelector("h3").textContent;

        switch (title) {

            case "Quick Order":
                window.location.href = "products.html";
                break;

            case "My Orders":
                window.location.href = "orders.html";
                break;

            case "Track Delivery":
                window.location.href = "track-order.html";
                break;

            case "Support":
                window.location.href = "support.html";
                break;

        }

    });

});


// ===============================
// TOP BAR ICONS
// ===============================

const bellIcon = document.querySelector(".fa-bell");
const profileIcon = document.querySelector(".fa-user-circle");
const menuButton = document.querySelector(".menu-btn");

if (bellIcon) {
    bellIcon.addEventListener("click", () => {
        window.location.href = "notifications.html";
    });
}

if (profileIcon) {
    profileIcon.addEventListener("click", () => {
        window.location.href = "profile.html";
    });
}

if (menuButton) {
    menuButton.addEventListener("click", () => {
        document.body.classList.toggle("menu-open");
    });
}


// ===============================
// PRODUCT BUTTONS
// ===============================

const orderButtons = document.querySelectorAll(".product-card button");

orderButtons.forEach((button) => {

    button.addEventListener("click", () => {

        window.location.href = "products.html";

    });

});