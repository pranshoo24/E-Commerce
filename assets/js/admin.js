import { auth, db } from "./firebase-config.js";

import {
    addDoc,
    collection
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

onAuthStateChanged(auth, (user) => {

    if (!user) {

        window.location.href = "login.html";

    }

});

/* -----------------------------
   ADD PRODUCT
----------------------------- */

const addProductBtn = document.getElementById("addProductBtn");

if (addProductBtn) {

    addProductBtn.addEventListener("click", async () => {

        const productName =
            document.getElementById("productName").value.trim();

        const productPrice =
            document.getElementById("productPrice").value.trim();

        const productImage =
            document.getElementById("productImage").value.trim();

        const productDescription =
            document.getElementById("productDescription").value.trim();

        if (
            !productName ||
            !productPrice ||
            !productImage ||
            !productDescription
        ) {

            alert("Please fill all fields.");

            return;

        }

        await addDoc(collection(db, "products"), {

            name: productName,

            price: Number(productPrice),

            image: productImage,

            description: productDescription,

            createdAt: new Date().toISOString()

        });

        alert("Product Added Successfully!");

    });

}