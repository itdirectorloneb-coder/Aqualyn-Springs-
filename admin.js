/* ==========================================
        AQUALYN ADMIN DASHBOARD JS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
            SIDEBAR TOGGLE
    ========================== */

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.querySelector(".sidebar");

    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", () => {
            sidebar.classList.toggle("active");
        });
    }

    // Close sidebar when clicking outside (on mobile)
    document.addEventListener("click", (e) => {
        if (window.innerWidth <= 900) {
            if (sidebar && sidebar.classList.contains("active")) {
                if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                    sidebar.classList.remove("active");
                }
            }
        }
    });


    /* ==========================
            ACTIVE NAV HIGHLIGHT
    ========================== */

    const navItems = document.querySelectorAll(".nav-item");

    navItems.forEach(item => {
        item.addEventListener("click", function () {
            navItems.forEach(nav => nav.classList.remove("active"));
            this.classList.add("active");
        });
    });


    /* ==========================
            SEARCH BOX FOCUS
    ========================== */

    const searchInput = document.querySelector(".search-box input");

    if (searchInput) {
        searchInput.addEventListener("focus", () => {
            searchInput.parentElement.style.boxShadow = "0 0 0 3px rgba(0, 180, 216, 0.2)";
        });

        searchInput.addEventListener("blur", () => {
            searchInput.parentElement.style.boxShadow = "none";
        });
    }


    /* ==========================
            STAT CARDS ANIMATION
    ========================== */

    const statCards = document.querySelectorAll(".stat-card");

    statCards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(() => {
            card.style.transition = "0.5s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, 150 * index);
    });


    /* ==========================
            TABLE ROW HOVER
    ========================== */

    const tableRows = document.querySelectorAll("tbody tr");

    tableRows.forEach(row => {
        row.addEventListener("mouseenter", () => {
            row.style.background = "#f0f9ff";
        });

        row.addEventListener("mouseleave", () => {
            row.style.background = "transparent";
        });
    });


    /* ==========================
            QUICK ACTION FEEDBACK
    ========================== */

    const actionBtns = document.querySelectorAll(".action-btn");

    actionBtns.forEach(btn => {
        btn.addEventListener("click", function (e) {
            // Optional: prevent default if using # links
            // e.preventDefault();

            this.style.transform = "scale(0.95)";
            setTimeout(() => {
                this.style.transform = "";
            }, 150);
        });
    });


    /* ==========================
            CONSOLE MESSAGE
    ========================== */

    console.log("%cAqualyn Admin Dashboard Loaded", "color: #0077B6; font-size: 14px; font-weight: bold;");

});