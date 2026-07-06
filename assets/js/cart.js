/* =======================================================
   ShopSphere Cart
======================================================= */

// ---------------- Demo Cart Data ----------------

let cart = JSON.parse(

    localStorage.getItem("cart")

) || [];

    {
        id: 1,
        name: "Wireless Headphones",
        category: "Accessories",
        price: 2999,
        quantity: 1,
        image: "assets/images/products/headphone.png"
    },

    {
        id: 2,
        name: "Gaming Laptop",
        category: "Laptops",
        price: 69999,
        quantity: 1,
        image: "assets/images/products/laptop.png"
    }

];

const cartItems = document.getElementById("cartItems");

// ---------------- Initial Render ----------------

renderCart();


// =======================================================
// Render Cart
// =======================================================

function renderCart() {

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <h2>Your Cart Is Empty</h2>

                <p>Add some products to continue shopping.</p>

            </div>

        `;

        updateSummary();

        return;
    }

    cart.forEach(product => {

        cartItems.innerHTML += `

        <div class="cart-card">

            <div class="cart-image">

                <img
                    src="${product.image}"
                    alt="${product.name}">

            </div>

            <div class="cart-details">

                <h3>${product.name}</h3>

                <p class="cart-category">

                    ${product.category}

                </p>

                <p class="cart-price">

                    ₹${product.price}

                </p>

                <div class="quantity-box">

                    <button
                        class="quantity-btn"
                        onclick="decreaseQuantity(${product.id})">

                        -

                    </button>

                    <span class="quantity">

                        ${product.quantity}

                    </span>

                    <button
                        class="quantity-btn"
                        onclick="increaseQuantity(${product.id})">

                        +

                    </button>

                </div>

                <button
                    class="remove-btn"
                    onclick="removeProduct(${product.id})">

                    Remove

                </button>

            </div>

        </div>

        `;

    });

    updateSummary();

}


// =======================================================
// Increase Quantity
// =======================================================

function increaseQuantity(id) {

    const product = cart.find(item => item.id === id);

    if (product) {

        product.quantity++;

    }

    renderCart();

}


// =======================================================
// Decrease Quantity
// =======================================================

function decreaseQuantity(id) {

    const product = cart.find(item => item.id === id);

    if (!product) return;

    if (product.quantity > 1) {

        product.quantity--;

    }

    renderCart();

}


// =======================================================
// Remove Product
// =======================================================

function removeProduct(id) {

    cart = cart.filter(item => item.id !== id);

    renderCart();

}


// =======================================================
// Order Summary
// =======================================================

function updateSummary() {

    let subtotal = 0;

    cart.forEach(item => {

        subtotal += item.price * item.quantity;

    });

    const gst = subtotal * 0.18;

    const delivery = cart.length ? 99 : 0;

    const total = subtotal + gst + delivery;

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toLocaleString();

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(0);

    document.getElementById("grandTotal").textContent =
        "₹" + total.toFixed(0);

}