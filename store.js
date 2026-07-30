/*==================================================
        AQUALYN SPRINGS LTD.
        STORE ENGINE v1.0
==================================================*/

// Storage Key
const CART_KEY = "aqualyn_cart";

// Delivery Fee
const DELIVERY_FEE = 500;

// Discount
const DISCOUNT_PERCENT = 15;

// Cart Data
let cart = loadCart();

/*=========================================
        LOAD CART
=========================================*/
function loadCart() {
    const savedCart = localStorage.getItem(CART_KEY);
    if (savedCart) {
        return JSON.parse(savedCart);
    }
    return [];
}

/*=========================================
        SAVE CART
=========================================*/
function saveCart() {
    localStorage.setItem(
        CART_KEY,
        JSON.stringify(cart)
    );
}

/*=========================================
        GET CART
=========================================*/
function getCart() {
    return cart;
}

/*=========================================
        CLEAR CART
=========================================*/
function clearCart() {
    cart = [];
    saveCart();
}

/*=========================================
        FIND PRODUCT
=========================================*/
function findProduct(id) {
    return cart.find(item => item.id === id);
}
/*=========================================
        ADD TO CART
=========================================*/
function addToCart(product) {
    const existingProduct = findProduct(product.id);
    if (existingProduct) {
        existingProduct.quantity += product.quantity || 1;
    } else {
        cart.push({
            id: product.id,
            sku: product.sku,
            name: product.name,
            size: product.size,
            image: product.image,
            price: product.price,
            quantity: product.quantity || 1,
            stock: product.stock || 0
        });
    }
    saveCart();
}

/*=========================================
        REMOVE PRODUCT
=========================================*/
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
}

/*=========================================
        UPDATE QUANTITY
=========================================*/
function updateQuantity(productId, quantity) {
    const product = findProduct(productId);
    if (!product) return;
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    product.quantity = quantity;
    saveCart();
}

/*=========================================
        INCREASE QUANTITY
=========================================*/
function increaseQuantity(productId) {
    const product = findProduct(productId);
    if (!product) return;
    product.quantity++;
    saveCart();
}

/*=========================================
        DECREASE QUANTITY
=========================================*/
function decreaseQuantity(productId) {
    const product = findProduct(productId);
    if (!product) return;
    if (product.quantity > 1) {
        product.quantity--;
    } else {
        removeFromCart(productId);
    }
    saveCart();
}
/*=========================================
        CALCULATE SUBTOTAL
=========================================*/
function getSubtotal() {
    return cart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
}

/*=========================================
        CALCULATE DISCOUNT
=========================================*/
function getDiscount() {
    let discount = 0;
    cart.forEach(item => {
        // 15% discount for 75cl Bottled Water
        if (item.sku === "AQ-BW-075" && item.quantity >= 2) {
            discount += (item.price * item.quantity) * (DISCOUNT_PERCENT / 100);
        }
    });
    return discount;
}

/*=========================================
        DELIVERY FEE
=========================================*/
function getDeliveryFee() {
    if (cart.length === 0) {
        return 0;
    }
    return DELIVERY_FEE;
}

/*=========================================
        GRAND TOTAL
=========================================*/
function getTotal() {
    return getSubtotal() - getDiscount() + getDeliveryFee();
}

/*=========================================
        TOTAL ITEMS
=========================================*/
function getTotalItems() {
    return cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);
}

/*=========================================
        CART SUMMARY
=========================================*/
function getCartSummary() {
    return {
        items: getTotalItems(),
        subtotal: getSubtotal(),
        discount: getDiscount(),
        deliveryFee: getDeliveryFee(),
        total: getTotal(),
        savings: getDiscount()
    };
}
/*==================================================
        CART BADGE
==================================================*/
function updateCartBadge() {
    const badge = document.querySelector(".cart-badge");
    if (!badge) return;
    badge.textContent = getTotalItems();
}

/*==================================================
        REFRESH STORE
==================================================*/
function refreshStore() {
    saveCart();
    updateCartBadge();
}

/*==================================================
        PUBLIC STORE API
==================================================*/
window.store = {
    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    getCart,
    getCartSummary,
    getSubtotal,
    getDiscount,
    getDeliveryFee,
    getTotal,
    getTotalItems,
    clearCart,
    refreshStore
};

/*==================================================
        INITIALIZE STORE
==================================================*/
document.addEventListener("DOMContentLoaded", () => {
    updateCartBadge();
});

/*==================================================
        FIX: PROCEED TO CHECKOUT - OVERRIDE BAD ALERT
==================================================*/
function proceedToCheckout() {
    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }
    saveCart();
    window.location.href = "checkout.html";
}

function checkout() {
    proceedToCheckout();
}

// Add to public API so cart button can find it
window.store.proceedToCheckout = proceedToCheckout;
window.store.checkout = checkout;
window.proceedToCheckout = proceedToCheckout;
window.checkout = checkout;

// Auto-fix any button that says Proceed To Checkout
document.addEventListener("click", function(e){
    const btn = e.target.closest("button, a");
    if(!btn) return;
    if(btn.textContent.includes("Proceed To Checkout")){
        e.preventDefault();
        proceedToCheckout();
    }
});

// Kill the old bad alert forever
const oldAlert = window.alert;
window.alert = function(msg){
    if(typeof msg === "string" && msg.includes("Thank you for shopping")){
        window.location.href = "checkout.html";
        return;
    }
    oldAlert(msg);
};