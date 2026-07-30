
/* ==========================================
        AQUALYN PRODUCTS JS - PART 1
========================================== */

/* ==========================
        LOADER
========================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }, 2500);
    }

});

/* ==========================
        MINI CART
========================== */

let cartItems = 0;
let subTotal = 0;
let discount = 0;
let grandTotal = 0;

const cartCount = document.getElementById("cartCount");
const totalItems = document.getElementById("totalItems");
const subTotalText = document.getElementById("subTotal");
const discountText = document.getElementById("discount");
const grandTotalText = document.getElementById("grandTotal");

/* ==========================
      PRICE CONVERTER
========================== */

function getPrice(card) {

    const priceText = card.querySelector(".price").textContent;
    const amount = parseInt(priceText.replace(/[^0-9]/g, ""));
    return isNaN(amount) ? 0 : amount;

}

/* ==========================
      UPDATE SUMMARY
========================== */

function updateSummary() {

    discount = 0;

    /* 15% OFF when subtotal reaches 2 packs of bottled water or more */
    if (subTotal >= 9600) {
        discount = subTotal * 0.15;
    }

    grandTotal = subTotal - discount;

    if (cartCount) cartCount.textContent = cartItems;
    if (totalItems) totalItems.textContent = cartItems;
    if (subTotalText) subTotalText.textContent = "₦" + subTotal.toLocaleString();
    if (discountText) discountText.textContent = "₦" + discount.toLocaleString();
    if (grandTotalText) grandTotalText.textContent = "₦" + grandTotal.toLocaleString();

}

/* ==========================
      ADD TO CART
========================== */

document.querySelectorAll(".cart-btn").forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".product-card");
        const qty = parseInt(card.querySelector("input").value);
        const price = getPrice(card);

        cartItems += qty;
        subTotal += price * qty;

        updateSummary();

        this.innerHTML = '<i class="fa-solid fa-check"></i> Added';
        this.style.background = "#16a34a";

        setTimeout(() => {
            this.innerHTML = '<i class="fa-solid fa-cart-plus"></i> Add To Cart';
            this.style.background = "";
        }, 1500);

    });

});

/* ==========================
      BUY NOW
========================== */

document.querySelectorAll(".buy-btn").forEach(button => {

    button.addEventListener("click", () => {

        const summary = document.querySelector(".order-summary");
        if (summary) {
            window.scrollTo({
                top: summary.offsetTop,
                behavior: "smooth"
            });
        }

    });

});


/* ==========================================
        AQUALYN PRODUCTS JS - PART 2
========================================== */

/* ==========================
      LIVE QUANTITY CALCULATION
========================== */

document.querySelectorAll(".product-card").forEach(card => {

    const input = card.querySelector("input");
    const plus = card.querySelector(".plus");
    const minus = card.querySelector(".minus");

    if (!input || !plus || !minus) return;

    function calculate() {

        let qty = parseInt(input.value) || 1;
        if (qty < 1) qty = 1;
        input.value = qty;

        const price = getPrice(card);
        const total = price * qty;

        let totalText = card.querySelector(".live-total");

        if (!totalText) {
            totalText = document.createElement("p");
            totalText.className = "live-total";
            totalText.style.fontWeight = "700";
            totalText.style.color = "#0077b6";
            totalText.style.marginTop = "10px";
            card.querySelector(".quantity-box").after(totalText);
        }

        totalText.textContent = "Total: ₦" + total.toLocaleString();

    }

    plus.addEventListener("click", () => {
        input.value = parseInt(input.value) + 1;
        calculate();
    });

    minus.addEventListener("click", () => {
        if (parseInt(input.value) > 1) {
            input.value = parseInt(input.value) - 1;
        }
        calculate();
    });

    input.addEventListener("input", calculate);
    calculate();

});

/* ==========================
      FAVORITE BUTTON
========================== */

document.querySelectorAll(".favorite-btn").forEach(button => {

    button.addEventListener("click", function () {

        const icon = this.querySelector("i");
        icon.classList.toggle("fa-regular");
        icon.classList.toggle("fa-solid");
        this.classList.toggle("liked");

    });

});

/* ==========================
      PRODUCT SEARCH
========================== */

const searchInput = document.getElementById("searchProduct");
const products = document.querySelectorAll(".product-card");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const value = searchInput.value.toLowerCase();

        products.forEach(product => {

            const text = product.innerText.toLowerCase();
            product.style.display = text.includes(value) ? "block" : "none";

        });

    });

}

/* ==========================
      CATEGORY FILTER
========================== */

const categories = document.querySelectorAll(".category");

categories.forEach(category => {

    category.addEventListener("click", function () {

        categories.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        const selected = this.textContent.toLowerCase();

        products.forEach(product => {

            const text = product.innerText.toLowerCase();

            if (selected === "all") {
                product.style.display = "block";
            } else if (text.includes(selected.replace(" ", "")) || text.includes(selected)) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }

        });

    });

});

/* ==========================
      PRODUCT IMAGE ZOOM
========================== */

document.querySelectorAll(".product-card img").forEach(image => {

    image.addEventListener("click", function () {

        const overlay = document.createElement("div");
        overlay.style.position = "fixed";
        overlay.style.top = "0";
        overlay.style.left = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.background = "rgba(0,0,0,.9)";
        overlay.style.display = "flex";
        overlay.style.justifyContent = "center";
        overlay.style.alignItems = "center";
        overlay.style.zIndex = "99999";

        const img = document.createElement("img");
        img.src = this.src;
        img.style.maxWidth = "90%";
        img.style.maxHeight = "90%";
        img.style.borderRadius = "15px";

        overlay.appendChild(img);
        overlay.onclick = () => overlay.remove();

        document.body.appendChild(overlay);

    });

});


/* ==========================================
        AQUALYN PRODUCTS JS - PART 3
========================================== */

/* ==========================
      BACK BUTTON
========================== */

const goBack = document.getElementById("goBack");

if (goBack) {
    goBack.addEventListener("click", () => {
        history.back();
    });
}

/* ==========================
      SCROLL BUTTONS
========================== */

const scrollTopBtn = document.getElementById("scrollTop");
const scrollBottomBtn = document.getElementById("scrollBottom");

if (scrollTopBtn && scrollBottomBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            scrollTopBtn.classList.add("show");
        } else {
            scrollTopBtn.classList.remove("show");
        }

    });

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    scrollBottomBtn.addEventListener("click", () => {
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth"
        });
    });

}

/* ==========================
      RIPPLE EFFECT
========================== */

document.querySelectorAll(".nav-btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");
        ripple.classList.add("ripple");

        const rect = this.getBoundingClientRect();
        ripple.style.left = (e.clientX - rect.left) + "px";
        ripple.style.top = (e.clientY - rect.top) + "px";

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);

    });

});

/* ==========================
      CHECKOUT BUTTON
========================== */

const checkout = document.getElementById("checkoutBtn");

if (checkout) {

    checkout.addEventListener("click", () => {

        if (cartItems === 0) {
            alert("Your cart is empty.");
            return;
        }

        alert("Thank you for shopping with Aqualyn Springs!\n\nTotal Amount: ₦" + grandTotal.toLocaleString());

    });

}

/* ==========================
      MINI CART CLICK
========================== */

const miniCart = document.querySelector(".mini-cart");

if (miniCart) {

    miniCart.addEventListener("click", () => {

        const summary = document.querySelector(".order-summary");
        if (summary) {
            summary.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

}

/* ==========================
      BUTTON ANIMATION
========================== */

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", function () {

        this.style.transform = "scale(.95)";

        setTimeout(() => {
            this.style.transform = "";
        }, 150);

    });

});

/* ==========================
      IMAGE HOVER EFFECT
========================== */

document.querySelectorAll(".product-card img").forEach(image => {

    image.addEventListener("mouseenter", () => {
        image.style.transform = "scale(1.08)";
    });

    image.addEventListener("mouseleave", () => {
        image.style.transform = "scale(1)";
    });

});

/* ==========================
      READY MESSAGE
========================== */

console.log("✅ Aqualyn Products Page Loaded Successfully");