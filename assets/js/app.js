/* ==========================================================
   ShopSphere - Main JavaScript
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("✅ ShopSphere Loaded Successfully");

    initializeSearch();

    initializeNewsletter();

    initializeCartCounter();

    initializeSmoothScroll();

});



/* ==========================================================
   SEARCH
========================================================== */

function initializeSearch() {

    const searchInput = document.querySelector(".search-box input");

    const searchButton = document.querySelector(".search-box button");

    if (!searchInput || !searchButton) return;

    searchButton.addEventListener("click", () => {

        const keyword = searchInput.value.trim();

        if (keyword === "") {

            showToast("Please enter a product name.");

            return;

        }

        showToast(`Searching for "${keyword}"`);

    });

}



/* ==========================================================
   NEWSLETTER
========================================================== */

function initializeNewsletter() {

    const form = document.querySelector(".newsletter-form");

    if (!form) return;

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        const email = form.querySelector("input").value.trim();

        if (email === "") {

            showToast("Please enter your email.");

            return;

        }

        showToast("Thank you for subscribing!");

        form.reset();

    });

}



/* ==========================================================
   CART COUNTER
========================================================== */

function initializeCartCounter() {

    const counter = document.querySelector(".cart-count");

    if (!counter) return;

    let totalItems = localStorage.getItem("cartCount");

    if (!totalItems) {

        totalItems = 0;

        localStorage.setItem("cartCount", totalItems);

    }

    counter.textContent = totalItems;

}



/* ==========================================================
   SMOOTH SCROLL
========================================================== */

function initializeSmoothScroll() {

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function(e){

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if(target){

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        });

    });

}



/* ==========================================================
   TOAST MESSAGE
========================================================== */

function showToast(message){

    const toast=document.createElement("div");

    toast.className="toast";

    toast.innerText=message;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },100);

    setTimeout(()=>{

        toast.classList.remove("show");

        setTimeout(()=>{

            toast.remove();

        },300);

    },2500);

}