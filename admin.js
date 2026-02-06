// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc, doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBFFSkOREqgm9z1iux9ZPyFe0kCmJ53GJk",
    authDomain: "perez-christain-database-69f5b.firebaseapp.com",
    projectId: "perez-christain-database-69f5b",
    storageBucket: "perez-christain-database-69f5b.firebasestorage.app",
    messagingSenderId: "796893116861",
    appId: "1:796893116861:web:fd00408826bc4e3350fad4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth();
const db = getFirestore();

const postButton = document.querySelector('.post-button');
const updateButton = document.querySelector('.update-button');
const signoutButton = document.querySelector('.signout-button');

// Form submit handler
document.getElementById("sermonForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const url = document.getElementById("url").value;
    const minister = document.getElementById("minister").value;
    const topic = document.getElementById("topic").value;

    updateButton.innerHTML = `<div class="flex items-center justify-center mx-auto" id="spinner">
                <div class="w-5 h-5 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
                  </div>`;


    try {
        await addDoc(collection(db, "sermons"), {
            url,
            minister,
            topic,
            createdAt: new Date()
        });

        alert("Sermon saved successfully!");
        updateButton.innerHTML = 'Update Post'
        e.target.reset();
    } catch (error) {
        console.error("Error adding document: ", error);
        updateButton.innerHTML = 'Update Post'
    }
});


const form = document.getElementById("postForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const postId = document.getElementById("postId").value;
    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    postButton.innerHTML = `<div class="flex items-center justify-center mx-auto" id="spinner">
                <div class="w-5 h-5 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
                  </div>`;

    if (!postId) {
        alert("Please enter a Post ID to update!");
        return;
    }

    // Post reference
    const postRef = doc(db, "posts", postId);

    // --------------------------------------
    // UPDATE / CREATE POST
    // --------------------------------------
    await setDoc(
        postRef,
        {
            title: title,
            content: content,
            lastUpdated: serverTimestamp()
        },
        { merge: true } // ← Makes sure data is merged, not overwritten
    );

    alert("Post updated successfully!");
    postButton.innerHTML = `Post Sermon`;
});




// 🔐 Auth guard
onAuthStateChanged(auth, (user) => {
    console.log(user)
    if (!user) {
        // Not logged in → redirect
        window.location.href = "./login.html";
    }
});



signoutButton.addEventListener("click", async () => {
    await signOut(auth);
    location.href = "./index.html"
});
