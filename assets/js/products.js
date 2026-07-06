/* =======================================================
   ShopSphere Products
======================================================= */

const products = [

    {
        id: 1,
        name: "Wireless Headphones",
        category: "Accessories",
        price: 2999,
        oldPrice: 3999,
        rating: 4.5,
        image: "assets/images/products/headphone.png",
        badge: "-25%"
    },

    {
        id: 2,
        name: "Gaming Laptop",
        category: "Laptops",
        price: 69999,
        oldPrice: 79999,
        rating: 4.8,
        image: "assets/images/products/laptop.png",
        badge: "SALE"
    },

    {
        id: 3,
        name: "Smart Watch",
        category: "Accessories",
        price: 4499,
        oldPrice: 5999,
        rating: 4.2,
        image: "assets/images/products/watch.png",
        badge: "NEW"
    },

    {
        id: 4,
        name: "Running Shoes",
        category: "Fashion",
        price: 2199,
        oldPrice: 3199,
        rating: 5.0,
        image: "assets/images/products/shoes.png",
        badge: "HOT"
    }

];

const productsGrid = document.getElementById("productsGrid");

renderProducts(products);

function renderProducts(productList){

    if(!productsGrid) return;

    productsGrid.innerHTML = "";

    productList.forEach(product => {

        productsGrid.innerHTML += `

        <div class="product-card">

            <div class="product-image">

                <span class="discount-badge">
                    ${product.badge}
                </span>

                <button
    class="wishlist-btn"
    onclick="addToWishlist(${product.id})">

                    <i class="fa-regular fa-heart"></i>

                </button>

                <img
                    src="${product.image}"
                    alt="${product.name}">

            </div>

            <div class="product-details">

                <p class="product-category">

                    ${product.category}

                </p>

                <h3 class="product-title">

                    ${product.name}

                </h3>

                <div class="product-rating">

                    ⭐⭐⭐⭐⭐

                    <span>

                        (${product.rating})

                    </span>

                </div>

                <div class="product-price">

                    <span class="current-price">

                        ₹${product.price}

                    </span>

                    <span class="old-price">

                        ₹${product.oldPrice}

                    </span>

                </div>

                <div class="product-actions">

                    <button
                        class="add-cart-btn"
                        onclick="addToCart(${product.id})">

                        Add To Cart

                    </button>

                    <button class="view-btn">

                        <i class="fa-solid fa-eye"></i>

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

function addToCart(id){

    const product = products.find(item => item.id === id);

    if(!product) return;

    let cart = JSON.parse(

        localStorage.getItem("cart")

    ) || [];



    const existingProduct = cart.find(

        item => item.id === id

    );



    if(existingProduct){

        existingProduct.quantity++;

    }

    else{

        cart.push({

            ...product,

            quantity:1

        });

    }



    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );



    updateCartCount();

    showToast("Product Added Successfully");

}
/* =======================================================
   LIVE SEARCH
======================================================= */

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const keyword = this.value.toLowerCase();

        const filteredProducts = products.filter(product =>

            product.name.toLowerCase().includes(keyword) ||

            product.category.toLowerCase().includes(keyword)

        );

        renderProducts(filteredProducts);

    });

}



/* =======================================================
   SORT PRODUCTS
======================================================= */

const sortProducts = document.getElementById("sortProducts");

if (sortProducts) {

    sortProducts.addEventListener("change", function () {

        let sortedProducts = [...products];

        switch (this.value) {

            case "Price : Low to High":

                sortedProducts.sort((a, b) => a.price - b.price);

                break;

            case "Price : High to Low":

                sortedProducts.sort((a, b) => b.price - a.price);

                break;

            case "Newest":

                sortedProducts.reverse();

                break;

            default:

                break;

        }

        renderProducts(sortedProducts);

    });

}



/* =======================================================
   CATEGORY FILTER
======================================================= */

const categoryCheckboxes = document.querySelectorAll(
    '.filter-group input[type="checkbox"]'
);

categoryCheckboxes.forEach(checkbox => {

    checkbox.addEventListener("change", filterProducts);

});



/* =======================================================
   PRICE FILTER
======================================================= */

const priceRange = document.querySelector(
    '.filter-group input[type="range"]'
);

if (priceRange) {

    priceRange.addEventListener("input", filterProducts);

}



/* =======================================================
   FILTER FUNCTION
======================================================= */

function filterProducts() {

    const selectedCategories = [];

    categoryCheckboxes.forEach(box => {

        if (box.checked) {

            selectedCategories.push(

                box.parentElement.textContent.trim()

            );

        }

    });

    const maxPrice = Number(priceRange.value);

    const filtered = products.filter(product => {

        const categoryMatch =

            selectedCategories.length === 0 ||

            selectedCategories.includes(product.category);

        const priceMatch = product.price <= maxPrice;

        return categoryMatch && priceMatch;

    });

    renderProducts(filtered);

}
/* =======================================================
   PRICE VALUE UPDATE
======================================================= */

if (priceRange) {

    const priceValue = document.getElementById("priceValue");

    priceRange.addEventListener("input", function () {

        priceValue.textContent = this.value;

    });

}
function updateCartCount(){

    let cart = JSON.parse(

        localStorage.getItem("cart")

    ) || [];



    let total = 0;



    cart.forEach(item=>{

        total += item.quantity;

    });



    localStorage.setItem(

        "cartCount",

        total

    );



    const badge = document.querySelector(

        ".cart-count"

    );



    if(badge){

        badge.innerText = total;

    }

}



updateCartCount();

/* =======================================================
   ADD TO WISHLIST
======================================================= */

function addToWishlist(id){

    const product = products.find(

        item=>item.id===id

    );



    if(!product) return;



    let wishlist = JSON.parse(

        localStorage.getItem("wishlist")

    ) || [];



    const exists = wishlist.find(

        item=>item.id===id

    );



    if(exists){

        showToast(

            "Already In Wishlist"

        );

        return;

    }



    wishlist.push(product);



    localStorage.setItem(

        "wishlist",

        JSON.stringify(wishlist)

    );



    showToast(

        "Added To Wishlist"

    );

}