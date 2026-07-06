/* =======================================================
   ShopSphere Wishlist
======================================================= */

let wishlist = JSON.parse(

    localStorage.getItem("wishlist")

) || [];

const wishlistContainer = document.getElementById(

    "wishlistContainer"

);

renderWishlist();



/* =======================================================
   RENDER WISHLIST
======================================================= */

function renderWishlist(){

    if(!wishlistContainer) return;

    wishlistContainer.innerHTML = "";



    if(wishlist.length === 0){

        wishlistContainer.innerHTML = `

        <div class="empty-wishlist">

            <h2>Wishlist Is Empty</h2>

            <p>

                Save your favourite products here.

            </p>

        </div>

        `;

        return;

    }



    wishlist.forEach(product=>{

        wishlistContainer.innerHTML += `

        <div class="wishlist-card">

            <div class="wishlist-image">

                <img
                    src="${product.image}"
                    alt="${product.name}">

            </div>

            <div class="wishlist-content">

                <p class="wishlist-category">

                    ${product.category}

                </p>

                <h3 class="wishlist-title">

                    ${product.name}

                </h3>

                <div class="wishlist-rating">

                    ⭐⭐⭐⭐⭐

                    (${product.rating})

                </div>

                <div class="wishlist-price">

                    ₹${product.price}

                </div>

                <div class="wishlist-buttons">

                    <button

                        class="move-cart-btn"

                        onclick="moveToCart(${product.id})">

                        Move To Cart

                    </button>

                    <button

                        class="remove-wishlist-btn"

                        onclick="removeWishlist(${product.id})">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}



/* =======================================================
   REMOVE PRODUCT
======================================================= */

function removeWishlist(id){

    wishlist = wishlist.filter(

        item=>item.id!==id

    );



    localStorage.setItem(

        "wishlist",

        JSON.stringify(wishlist)

    );



    renderWishlist();

}



/* =======================================================
   MOVE TO CART
======================================================= */

function moveToCart(id){

    const product = wishlist.find(

        item=>item.id===id

    );



    if(!product) return;



    let cart = JSON.parse(

        localStorage.getItem("cart")

    ) || [];



    const exists = cart.find(

        item=>item.id===id

    );



    if(exists){

        exists.quantity++;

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



    removeWishlist(id);



    localStorage.setItem(

        "cartCount",

        cart.reduce(

            (sum,item)=>sum+item.quantity,

            0

        )

    );



    showToast(

        "Moved To Cart"

    );

}