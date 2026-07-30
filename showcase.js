/* ==========================================
        AQUALYN SHOWCASE JS - PART 1
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
        WELCOME POPUP
    ========================== */

    const popup = document.createElement("div");

    popup.className = "welcome-popup";

    popup.innerHTML = `

        <button class="popup-close">&times;</button>

        <div class="popup-icon">💧</div>

        <h3>Welcome To Aqualyn Springs</h3>

        <p>

            Refreshing Lives, One Drop at a Time.

        </p>

        <p>

            🎉 Buy <strong>2 Packs</strong> of Premium Bottled Water
            and enjoy <strong>15% OFF</strong>.

        </p>

        <a href="products.html" class="popup-btn">

            Start Shopping

        </a>

    `;

    document.body.appendChild(popup);

    setTimeout(() => {

        popup.classList.add("show");

    },3000);

    popup.querySelector(".popup-close").onclick = ()=>{

        popup.classList.remove("show");

    };

    setTimeout(()=>{

        popup.classList.remove("show");

    },12000);
    /* ==========================================
        SHOWCASE INTRO
========================================== */

window.addEventListener("load",()=>{

const intro=document.getElementById("showcaseIntro");

const hero=document.querySelector(".hero");

const water=document.querySelector(".water");

setTimeout(()=>{

water.classList.add("splash");

},2600);

setTimeout(()=>{

intro.classList.add("hide");

hero.style.animationPlayState="running";

},5000);

});

    /* ==========================
        PRODUCT CARD EFFECT
    ========================== */

    const cards=document.querySelectorAll(".product-card");

    cards.forEach(card=>{

        card.addEventListener("mouseenter",()=>{

            card.classList.add("active-card");

        });

        card.addEventListener("mouseleave",()=>{

            card.classList.remove("active-card");

        });

    });

    /* ==========================
        BUTTON RIPPLE EFFECT
    ========================== */

    document.querySelectorAll("button,.btn,.buy-btn").forEach(btn=>{

        btn.addEventListener("click",function(e){

            const ripple=document.createElement("span");

            ripple.className="ripple";

            ripple.style.left=e.offsetX+"px";

            ripple.style.top=e.offsetY+"px";

            this.appendChild(ripple);

            setTimeout(()=>{

                ripple.remove();

            },600);

        });

    });

    /* ==========================
        AUTO HIGHLIGHT OFFER
    ========================== */

    const offer=document.querySelector(".offer-banner");

    if(offer){

        setInterval(()=>{

            offer.classList.toggle("offer-glow");

        },3500);

    }

    /* ==========================
        FLOATING WATER DROPS
    ========================== */

    setInterval(()=>{

        const drop=document.createElement("div");

        drop.className="water-drop-float";

        drop.innerHTML="💧";

        drop.style.left=Math.random()*100+"vw";

        drop.style.fontSize=(18+Math.random()*18)+"px";

        document.body.appendChild(drop);

        setTimeout(()=>{

            drop.remove();

        },6000);

    },2500);

});
/* ==========================================
        AQUALYN SHOWCASE JS - PART 2
========================================== */

/* ==========================
      IMAGE LIGHTBOX
========================== */

const galleryImages = document.querySelectorAll(".gallery-img");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const closeLightbox = document.getElementById("closeLightbox");

const previousImage = document.getElementById("previousImage");

const nextImage = document.getElementById("nextImage");

let currentImage = 0;

/* Open Lightbox */

galleryImages.forEach((image,index)=>{

    image.addEventListener("click",()=>{

        currentImage=index;

        lightbox.style.display="flex";

        lightboxImage.src=galleryImages[currentImage].src;

        lightboxImage.alt=galleryImages[currentImage].alt;

        document.body.style.overflow="hidden";

        lightbox.classList.add("fade-open");

    });

});

/* Close */

function closeGallery(){

    lightbox.style.display="none";

    document.body.style.overflow="auto";

}

closeLightbox.addEventListener("click",closeGallery);

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        closeGallery();

    }

});

/* Previous */

function showPrevious(){

    currentImage--;

    if(currentImage<0){

        currentImage=galleryImages.length-1;

    }

    lightboxImage.src=galleryImages[currentImage].src;

    lightboxImage.alt=galleryImages[currentImage].alt;

}

/* Next */

function showNext(){

    currentImage++;

    if(currentImage>=galleryImages.length){

        currentImage=0;

    }

    lightboxImage.src=galleryImages[currentImage].src;

    lightboxImage.alt=galleryImages[currentImage].alt;

}

previousImage.addEventListener("click",showPrevious);

nextImage.addEventListener("click",showNext);

/* ==========================
      KEYBOARD SUPPORT
========================== */

document.addEventListener("keydown",(e)=>{

    if(lightbox.style.display!=="flex") return;

    if(e.key==="ArrowLeft"){

        showPrevious();

    }

    if(e.key==="ArrowRight"){

        showNext();

    }

    if(e.key==="Escape"){

        closeGallery();

    }

});

/* ==========================
      MOBILE SWIPE
========================== */

let touchStartX=0;

lightbox.addEventListener("touchstart",(e)=>{

    touchStartX=e.touches[0].clientX;

});

lightbox.addEventListener("touchend",(e)=>{

    let touchEndX=e.changedTouches[0].clientX;

    let distance=touchStartX-touchEndX;

    if(distance>60){

        showNext();

    }

    if(distance<-60){

        showPrevious();

    }

});

/* ==========================
      DOUBLE TAP TO ZOOM
========================== */

let zoom=false;

lightboxImage.addEventListener("dblclick",()=>{

    zoom=!zoom;

    if(zoom){

        lightboxImage.style.transform="scale(1.8)";

        lightboxImage.style.cursor="zoom-out";

    }else{

        lightboxImage.style.transform="scale(1)";

        lightboxImage.style.cursor="zoom-in";

    }

});

/* ==========================
      AUTO PLAY GALLERY
========================== */

let autoGallery=setInterval(()=>{

    if(lightbox.style.display==="flex"){

        showNext();

    }

},5000);

/* Pause Auto Play */

lightbox.addEventListener("mouseenter",()=>{

    clearInterval(autoGallery);

});

lightbox.addEventListener("mouseleave",()=>{

    autoGallery=setInterval(()=>{

        if(lightbox.style.display==="flex"){

            showNext();

        }

    },5000);

});

/* ==========================
      IMAGE LOADING EFFECT
========================== */

lightboxImage.addEventListener("load",()=>{

    lightboxImage.classList.add("image-loaded");

});
/* ==========================================
        AQUALYN SHOWCASE JS - PART 3
========================================== */

/* ==========================
      SMART NAVIGATION
========================== */

const backBtn = document.getElementById("goBack");
const topBtn = document.getElementById("scrollTop");
const bottomBtn = document.getElementById("scrollBottom");

/* ---------- Back Button ---------- */

backBtn.addEventListener("click", () => {

    if (navigator.vibrate) {

        navigator.vibrate(20);

    }

    if (window.history.length > 1) {

        window.history.back();

    } else {

        window.location.href = "index.html";

    }

});

/* ---------- Up & Down Buttons ---------- */

function updateNavigation() {

    const scrollTop = window.pageYOffset;

    const pageHeight = document.documentElement.scrollHeight;

    const windowHeight = window.innerHeight;

    /* Show Top Button */

    if (scrollTop > 300) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

    /* Hide Bottom Button At Bottom */

    if (scrollTop + windowHeight >= pageHeight - 10) {

        bottomBtn.style.opacity = "0";

        bottomBtn.style.pointerEvents = "none";

    } else {

        bottomBtn.style.opacity = "1";

        bottomBtn.style.pointerEvents = "auto";

    }

}

window.addEventListener("scroll", updateNavigation);

updateNavigation();

/* ---------- Scroll To Top ---------- */

topBtn.addEventListener("click", () => {

    if (navigator.vibrate) {

        navigator.vibrate(20);

    }

    topBtn.classList.add("clicked");

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

    setTimeout(() => {

        topBtn.classList.remove("clicked");

    }, 350);

});

/* ---------- Scroll To Bottom ---------- */

bottomBtn.addEventListener("click", () => {

    if (navigator.vibrate) {

        navigator.vibrate(20);

    }

    bottomBtn.classList.add("clicked");

    window.scrollTo({

        top: document.documentElement.scrollHeight,

        behavior: "smooth"

    });

    setTimeout(() => {

        bottomBtn.classList.remove("clicked");

    }, 350);

});

/* ---------- Ripple Animation ---------- */

document.querySelectorAll(".nav-btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        ripple.className = "ripple";

        ripple.style.left = e.offsetX + "px";

        ripple.style.top = e.offsetY + "px";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

/* ==========================
      SCROLL REVEAL
========================== */

const revealElements=document.querySelectorAll(

".product-card,.feature-card,.review-card,.gallery-img,.offer-banner,.bulk-orders"

);

function revealOnScroll(){

    revealElements.forEach(item=>{

        const top=item.getBoundingClientRect().top;

        if(top<window.innerHeight-120){

            item.classList.add("show-item");

        }

    });

}

window.addEventListener("scroll",revealOnScroll);

revealOnScroll();

/* ==========================
      COUNTER ANIMATION
========================== */

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

    let target=Number(counter.dataset.target);

    let count=0;

    let speed=Math.max(1,Math.floor(target/120));

    function update(){

        count+=speed;

        if(count>=target){

            counter.innerHTML=target.toLocaleString()+"+";

        }else{

            counter.innerHTML=count.toLocaleString()+"+";

            requestAnimationFrame(update);

        }

    }

    update();

});

/* ==========================
      BUTTON SOUND EFFECT
========================== */

document.querySelectorAll(".btn,.buy-btn").forEach(button=>{

    button.addEventListener("click",()=>{

        if(navigator.vibrate){

            navigator.vibrate(25);

        }

    });

});

/* ==========================
      BACKGROUND PARALLAX
========================== */

window.addEventListener("scroll",()=>{

    document.body.style.backgroundPositionY=

    -(window.scrollY*0.15)+"px";

});

/* ==========================
      LIVE VISITOR MESSAGE
========================== */

const visitorMessage=document.createElement("div");

visitorMessage.className="visitor-message";

visitorMessage.innerHTML="💧 Thank you for choosing Aqualyn Springs.";

document.body.appendChild(visitorMessage);

setTimeout(()=>{

    visitorMessage.classList.add("show");

},6000);

setTimeout(()=>{

    visitorMessage.classList.remove("show");

},12000);

/* ==========================
      PRODUCT BADGE
========================== */

document.querySelectorAll(".product-card").forEach(card=>{

    const badge=document.createElement("span");

    badge.className="product-badge";

    badge.innerHTML="⭐ Best Seller";

    card.appendChild(badge);

});

/* ==========================
      FINISHED
========================== */

console.log("✅ Aqualyn Showcase Loaded Successfully");