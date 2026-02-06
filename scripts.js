// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc, doc, getDoc } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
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
const db = getFirestore();

/* 
// Form submit handler
document.getElementById("sermonForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const url = document.getElementById("url").value;
    const minister = document.getElementById("minister").value;
    const topic = document.getElementById("topic").value;

    try {
        await addDoc(collection(db, "sermons"), {
            url,
            minister,
            topic,
            createdAt: new Date()
        });

        alert("Sermon saved successfully!");
        e.target.reset();
    } catch (error) {
        console.error("Error adding document: ", error);
    }
}); */

async function loadSermons() {
    const spinner = document.getElementById('spinner');

    // SHOW spinner before starting async operation
    spinner.classList.remove('hidden');
    try {
        const sermonContainer = document.getElementById("sermon-container");

        const querySnapshot = await getDocs(collection(db, "sermons"));

        querySnapshot.forEach((doc) => {
            const data = doc.data();

            // Create sermon block
            let sermon = document.createElement("div");
            sermon.classList.add('bg-white', 'shadow-lg', 'rounded-lg', 'p-6', 'hover:shadow-xl', 'transition-transform');
            sermon.innerHTML = `
        <h3 class="text-xl font-semibold text-blue-600 mb-2">${data.topic}</h3>
        <p class="text-gray-700 mb-4">Minister: ${data.minister}</p>
        <a href="${data.url}" target="_blank" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        Watch Video</a>
`;

            sermonContainer.appendChild(sermon);
        });

    } catch (error) {
        console.error("Error loading sermons:", error);
        sermonContainer.textContent = "Failed to load sermons. Please try again later.";
        console.log(sermonContainer)
    } finally {
        // HIDE spinner after operation completes or fails
        spinner.classList.add('hidden');
    }

}

loadSermons();




async function loadPost() {
    const postId = "home"; // 👈 replace with your document ID

    const ref = doc(db, "posts", postId);
    const snap = await getDoc(ref);

    if (!snap.exists()) {
        document.getElementById("postTitle").textContent = "Post not found";
        document.getElementById("postContent").textContent = "Post not found";
        return;
    }

    const data = snap.data();

    // Update the HTML
    document.getElementById("postTitle").textContent = data.title;
    document.getElementById("postContent").textContent = data.content;

    // Show formatted date if it exists
    if (data.lastUpdated) {
        const date = data.lastUpdated.toDate();
        document.getElementById("postDate").textContent =
            "Last updated: " + date.toLocaleString();
    } else {
        document.getElementById("postDate").textContent =
            "Last updated: No date available";
    }
}

loadPost();

