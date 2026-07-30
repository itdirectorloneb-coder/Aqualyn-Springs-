/*==================================================
        AQUALYN SPRINGS LTD.
        CART PAGE
==================================================*/

const cartContainer = document.getElementById("cartItems");
const emptyCart = document.getElementById("emptyCart");

const cartCount = document.getElementById("cartCount");
const summaryItems = document.getElementById("summaryItems");
const subtotal = document.getElementById("subtotal");
const discount = document.getElementById("discount");
const delivery = document.getElementById("delivery");
const grandTotal = document.getElementById("grandTotal");
const savedMoney = document.getElementById("savedMoney");

let cart = store.getCart();

/*==================================
        FORMAT MONEY
==================================*/

function money(value){

    return "₦" + value.toLocaleString();

}

/*==================================
        LOAD CART
==================================*/

function loadCart(){

    cart = store.getCart();

    cartContainer.innerHTML = "";

    if(cart.length === 0){

        document.querySelector(".cart-container").style.display="none";

        emptyCart.style.display="flex";

        return;

    }

    document.querySelector(".cart-container").style.display="grid";

    emptyCart.style.display="none";

    let itemCount = 0;

    let sub = 0;

    let saved = 0;

    cart.forEach((item,index)=>{

        itemCount += item.quantity;

        sub += item.price * item.quantity;

        if(item.quantity >= 2){

            saved += item.price * item.quantity * 0.15;

        }

        cartContainer.innerHTML += `

<div class="cart-item">

<img src="${item.image}" alt="${item.name}">

<div class="cart-info">

<h3>${item.name}</h3>

<p>${item.size}</p>

<p>SKU: ${item.sku}</p>

<h4>${money(item.price)}</h4>

<div class="quantity-controls">

<button class="minus"

data-index="${index}">

−

</button>

<span>

${item.quantity}

</span>

<button class="plus"

data-index="${index}">

+

</button>

</div>

<p class="item-total">

${money(item.price * item.quantity)}

</p>

<div class="item-actions">

<button class="wishlist-btn"

data-index="${index}">

❤️ Wishlist

</button>

<button class="remove-btn"

data-index="${index}">

🗑 Remove

</button>

</div>

</div>

</div>

`;

    });

    updateSummary(itemCount,sub,saved);

}
/*==================================
        UPDATE SUMMARY
==================================*/

function updateSummary(items, sub, saved){

    const deliveryFee = sub >= 20000 ? 0 : 500;

    const total = sub - saved + deliveryFee;

    cartCount.textContent = items;
    summaryItems.textContent = items;

    subtotal.textContent = money(sub);
    discount.textContent = "-" + money(saved);
    delivery.textContent = money(deliveryFee);
    grandTotal.textContent = money(total);
    savedMoney.textContent = money(saved);

    updateProgress(sub);
}

/*==================================
        ORDER PROGRESS
==================================*/

function updateProgress(sub){

    const progressFill =
        document.getElementById("progressFill");

    const progressPercent =
        document.getElementById("progressPercent");

    const progressMessage =
        document.getElementById("progressMessage");

    const deliveryFill =
        document.getElementById("deliveryFill");

    const deliveryMessage =
        document.getElementById("freeDeliveryMessage");

    const reward =
        document.getElementById("deliveryReward");

    let percent = Math.min((sub / 20000) * 100,100);

    progressFill.style.width = percent + "%";
    deliveryFill.style.width = percent + "%";

    progressPercent.textContent =
        Math.round(percent) + "%";

    if(sub >= 20000){

        progressMessage.textContent =
        "🎉 Ready for Checkout!";

        deliveryMessage.innerHTML =
        "<strong>🎉 Congratulations!</strong><br>You unlocked FREE DELIVERY!";

        reward.style.display="flex";

        setTimeout(()=>{

            reward.style.display="none";

        },2500);

    }else{

        let remaining = 20000 - sub;

        progressMessage.textContent =
        "Keep Shopping";

        deliveryMessage.innerHTML =
        "Spend <strong>" +
        money(remaining) +
        "</strong> more to enjoy <strong>FREE DELIVERY</strong>.";

    }

}

/*==================================
        QUANTITY BUTTONS
==================================*/

document.addEventListener("click",(event)=>{

    if(event.target.classList.contains("plus")){

        let index =
        event.target.dataset.index;

        cart[index].quantity++;

        store.saveCart(cart);

        loadCart();

    }

    if(event.target.classList.contains("minus")){

        let index =
        event.target.dataset.index;

        if(cart[index].quantity>1){

            cart[index].quantity--;

            store.saveCart(cart);

            loadCart();

        }

    }

});
/*==================================
        REMOVE ITEM
==================================*/

document.addEventListener("click",(event)=>{

    if(event.target.classList.contains("remove-btn")){

        const index = event.target.dataset.index;

        if(confirm("Remove this item from your cart?")){

            cart.splice(index,1);

            store.saveCart(cart);

            showToast("🗑 Item removed successfully");

            loadCart();

        }

    }

});

/*==================================
        MOVE TO WISHLIST
==================================*/

document.addEventListener("click",(event)=>{

    if(event.target.classList.contains("wishlist-btn")){

        const index = event.target.dataset.index;

        let wishlist = JSON.parse(
            localStorage.getItem("aqualyn_wishlist")
        ) || [];

        if(!wishlist.includes(cart[index].id)){

            wishlist.push(cart[index].id);

        }

        localStorage.setItem(
            "aqualyn_wishlist",
            JSON.stringify(wishlist)
        );

        showToast("❤️ Moved to Wishlist");

    }

});

/*==================================
        TOAST MESSAGE
==================================*/

function showToast(message){

    const toast =
        document.getElementById("cartToast");

    if(!toast) return;

    toast.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        <span>${message}</span>
    `;

    toast.style.display = "flex";

    setTimeout(()=>{

        toast.style.display="none";

    },2500);

}

/*==================================
        CHECKOUT BUTTON
==================================*/

const checkoutButton =
    document.querySelector(".checkout-btn");

if(checkoutButton){

    checkoutButton.addEventListener("click",()=>{

        if(cart.length===0){

            alert("Your cart is empty.");

            return;

        }

        window.location.href="checkout.html";

    });

}

/*==================================
        CONTINUE SHOPPING
==================================*/

const continueShopping =
    document.querySelector(".continue-shopping");

if(continueShopping){

    continueShopping.addEventListener("click",(event)=>{

        event.preventDefault();

        window.location.href="products.html";

    });

}

/*==================================
        BACK BUTTON
==================================*/

const backButton =
    document.querySelector(".back-btn");

if(backButton){

    backButton.addEventListener("click",()=>{

        history.back();

    });

}

/*==================================
        INITIALIZE PAGE
==================================*/

window.addEventListener("load",()=>{

    loadCart();

});

console.log("✅ Cart Ready");