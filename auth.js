import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    getFirestore,
    setDoc,
    doc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// FIREBASE CONFIG
const firebaseConfig = {
    apiKey: "AIzaSyA45JqMCDzU2NU_eQpVIloBhdyZbVFoHxU",
    authDomain: "bc25-dd034.firebaseapp.com",
    projectId: "bc25-dd034",
    storageBucket: "bc25-dd034.firebasestorage.app",
    messagingSenderId: "353214019730",
    appId: "1:353214019730:web:3e746d962c1eea904e8e4b"
};


// INITIALIZE FIREBASE
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);


// ELEMENTS
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const toggleBtn = document.getElementById("toggleBtn");
const switchText = document.getElementById("switchText");
const nameBox = document.getElementById("nameBox");

const authForm = document.getElementById("authForm");

const message = document.getElementById("message");

let isLogin = false;


// UPDATE FORM
function updateForm() {

    if (isLogin) {

        formTitle.innerText = "Login";

        submitBtn.innerText = "Login";

        nameBox.style.display = "none";

        switchText.innerHTML =
            `Don't have an account?
            <span id="toggleBtn">Sign Up</span>`;

    }

    else {

        formTitle.innerText = "Create Account";

        submitBtn.innerText = "Sign Up";

        nameBox.style.display = "block";

        switchText.innerHTML =
            `Already have an account?
            <span id="toggleBtn">Login</span>`;
    }


    // ADD CLICK EVENT AGAIN
    document
        .getElementById("toggleBtn")
        .addEventListener("click", () => {

            isLogin = !isLogin;

            updateForm();
        });
}


// START
updateForm();

// FORM SUBMIT
authForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;


    try {

        // SIGN UP
        if (!isLogin) {

            const userCredential =
                await createUserWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

            const user = userCredential.user;


            // UPDATE PROFILE
            await updateProfile(user, {
                displayName: name
            });


            // SAVE TO FIRESTORE DATABASE
            await setDoc(doc(db, "users", user.uid), {

                fullName: name,
                email: email,
                uid: user.uid,
                createdAt: new Date()

            });


            message.innerHTML =
                "Account created successfully";

            message.className = "message success";


            // REDIRECT
            setTimeout(() => {

                window.location.href = "members.html";

            }, 2000);

        }


        // LOGIN
        else {

            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            message.innerHTML = "Login successful";

            message.className = "message success";


            setTimeout(() => {

                window.location.href = "members.html";

            }, 2000);
        }

    }

    catch (error) {

            let msg = "Something went wrong";

            if (error.code === "auth/email-already-in-use") {
                msg = "This email is already registered";
            }
            else if (error.code === "auth/weak-password") {
                msg = "Password should be at least 6 characters";
            }
            else if (error.code === "auth/invalid-email") {
                msg = "Invalid email address";
            }
            else if (error.code === "auth/wrong-password") {
                msg = "Incorrect password";
            }
            else if (error.code === "auth/user-not-found") {
                msg = "No account found for this email";
            }

            message.innerHTML = msg;
            message.className = "message error";
        }

        message.className = "message error";
    }
);