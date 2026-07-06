import { auth, db } from "./firebase-config.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  sendEmailVerification
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import {
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

/* -----------------------------
   Toast
----------------------------- */

function showToast(message) {
    alert(message);
}

/* -----------------------------
   SIGNUP
----------------------------- */

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const name =
            document.getElementById("signupName").value.trim();

        const email =
            document.getElementById("signupEmail").value.trim();

        const password =
            document.getElementById("signupPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {

            showToast("Passwords do not match");

            return;

        }

        try {

            const userCredential =
                await createUserWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

            await updateProfile(userCredential.user, {

                displayName: name

            });

             


             try {

    await sendEmailVerification(userCredential.user);

    alert("Verification email sent successfully!");

} catch (error) {

    console.error(error);

    alert(error.message);

}
             

            await setDoc(doc(db, "users", userCredential.user.uid), {

    uid: userCredential.user.uid,

    name: name,

    email: email,

    createdAt: new Date().toISOString()

});

            showToast("Account created successfully");

            window.location.href = "login.html";

        }

        catch (error) {

            showToast(error.message);

        }

    });

}

/* -----------------------------
   LOGIN
----------------------------- */

const loginForm =
    document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const email =
            document.getElementById("loginEmail").value;

        const password =
            document.getElementById("loginPassword").value;

        try {

           const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password
);

if (!userCredential.user.emailVerified) {

    alert("Please verify your email before logging in.");

    await signOut(auth);

    return;

}

showToast("Login Successful");

window.location.href = "index.html";

        }

        catch (error) {

            showToast(error.message);

        }

    });

}

/* -----------------------------
   LOGOUT
----------------------------- */

window.logout = async function () {

    await signOut(auth);

    location.href = "login.html";

};

/* -----------------------------
   CURRENT USER
----------------------------- */

onAuthStateChanged(auth, (user) => {

    const logoutBtn = document.getElementById("logoutBtn");
    const userIcon = document.getElementById("userIcon");

    if (user) {

        console.log("Logged In :", user.email);

        if (logoutBtn) {
            logoutBtn.style.display = "inline-block";
        }

        if (userIcon) {
            userIcon.style.display = "none";
        }

    } else {

        console.log("No User");

        if (logoutBtn) {
            logoutBtn.style.display = "none";
        }

        if (userIcon) {
            userIcon.style.display = "inline-block";
        }

    }

});
/* -----------------------------
   LOGOUT BUTTON
----------------------------- */

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", async (e) => {

        e.preventDefault();

        await signOut(auth);

        alert("Logged Out Successfully");

        window.location.href = "login.html";
        
    });

}

/* -----------------------------
   FORGOT PASSWORD
----------------------------- */

const forgotPasswordLink = document.getElementById("forgotPasswordLink");

if (forgotPasswordLink) {

    forgotPasswordLink.addEventListener("click", async (e) => {

        e.preventDefault();

        const email = prompt("Enter your registered email:");

        if (!email) return;

        try {

            await sendPasswordResetEmail(auth, email);

            alert("Password reset email sent successfully.");

        } catch (error) {

            alert(error.message);

        }

    });

}
