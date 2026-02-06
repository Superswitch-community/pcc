// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore, getDoc, addDoc, doc } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries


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

var loginButton = document.getElementById('login-button');


loginButton.addEventListener("click", async () => {
  /* e.preventDefault(); */
  loginButton.innerHTML = `<div class="flex items-center justify-center mx-auto" id="spinner">
                <div class="w-5 h-5 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
                  </div>`
  loginButton.disabled = true;

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;


  try {
    // Sign in with email & password
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;


    location.href = "./admin.html";

  } catch (error) {
    console.error(error);

    alert(error.message);

    loginButton.innerHTML = "Login";
    loginButton.disabled = false;
  }


});



/* loginButton.addEventListener("click", async () => {

  try {

    // DOM
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;


    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    alert('accounted created')
    console.log("User:", userCredential.user);
  } catch (error) {
    console.error(error);
  }
}); */
