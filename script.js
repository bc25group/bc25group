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

// INIT FIREBASE
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);



// SEARCH (safe)
const searchInput = document.getElementById("searchInput");
const projectCards = document.querySelectorAll(".project-card");

if (searchInput) {
    searchInput.addEventListener("keyup", () => {

        const value = searchInput.value.toLowerCase();

        projectCards.forEach(card => {

            const title = card.querySelector("h3").textContent.toLowerCase();

            if (title.includes(value)) {
                card.style.display = "block";
                card.style.animation = "fadeUp 0.5s ease";
            } else {
                card.style.display = "none";
            }
        });
    });
}


// AUTH STATE
onAuthStateChanged(auth, (user) => {

    const joinBtn = document.getElementById("joinBtn");
    const userArea = document.getElementById("userArea");
    const logoutBtn = document.getElementById("logoutBtn");

    const profileUsername =
        document.getElementById("profileUsername");

    const profileName =
        document.getElementById("profileName");

    const profileEmail =
        document.getElementById("profileEmail");

    if (user) {

        // Hide Join button
        if (joinBtn)
            joinBtn.style.display = "none";

        // Show profile
        if (userArea)
            userArea.style.display = "block";

        // Show logout
        if (logoutBtn)
            logoutBtn.style.display = "inline-block";

        // User info
        if (profileUsername)
            profileUsername.innerText =
                user.displayName || "Member";

        if (profileName)
            profileName.innerText =
                user.displayName || "Member";

        if (profileEmail)
            profileEmail.innerText =
                user.email;

    } else {

        // Show Join button
        if (joinBtn)
            joinBtn.style.display = "inline-block";

        // Hide profile
        if (userArea)
            userArea.style.display = "none";

        // Hide logout
        if (logoutBtn)
            logoutBtn.style.display = "none";
    }
});


// OPEN PROFILE
window.openProfile = () => {

    document.getElementById("profileModal")
        .style.display = "flex";
};


// CLOSE PROFILE
window.closeProfile = () => {

    document.getElementById("profileModal")
        .style.display = "none";
};


// LOGOUT
window.logoutUser = async () => {

    await signOut(auth);

    window.location.href = "index.html";
};
