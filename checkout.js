window.addEventListener("DOMContentLoaded", () => {
    const data = JSON.parse(localStorage.getItem("aqualyn_cart_temp"));
    
    if (!data || data.cartItems === 0) {
        document.getElementById("checkoutItems").innerHTML = "<p>Your cart is empty. Go back to <a href='products.html'>shop</a></p>";
        return;
    }

    document.getElementById("itemCount").textContent = data.cartItems;
    document.getElementById("subTotalCheckout").textContent = "₦" + data.subTotal.toLocaleString();
    document.getElementById("discountCheckout").textContent = "₦" + data.discount.toLocaleString();
    document.getElementById("grandTotalCheckout").textContent = "₦" + data.grandTotal.toLocaleString();
});

document.getElementById("checkoutForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const name = document.getElementById("custName").value;
    
    alert("Order placed successfully, " + name + "! We will contact you shortly for delivery.");
    
    localStorage.removeItem("aqualyn_cart_temp");
    window.location.href = "index.html";
});