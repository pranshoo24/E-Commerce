import { auth, db } from "./firebase-config.js";

import {
    onAuthStateChanged,
    updateProfile
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

import {
    doc,
    getDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    const userRef = doc(db, "users", user.uid);

    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {

        const data = userSnap.data();

        document.getElementById("profileName").textContent = data.name;

document.getElementById("profileEmail").textContent = data.email;

    }

});
const editProfileBtn = document.getElementById("editProfileBtn");

if (editProfileBtn) {

   editProfileBtn.addEventListener("click", async () => {

    const input = document.getElementById("editName");

    if (input.style.display === "none" || input.style.display === "") {

        input.style.display = "block";
        input.focus();
        return;

    }

    const newName = input.value.trim();

    if (!newName) {

        alert("Please enter your name.");
        return;

    }

    const user = auth.currentUser;

    await updateDoc(doc(db, "users", user.uid), {

        name: newName

    });

    await updateProfile(user, {
    displayName: newName
});

    alert("Profile Updated Successfully");

    location.reload();

});

}