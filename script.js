function toggleBrands(categoryId) {
    const brandsElement = document.getElementById(categoryId);
    if (brandsElement.style.display === "none" || brandsElement.style.display === "") {
        brandsElement.style.display = "block";
    } else {
        brandsElement.style.display = "none";
    }
}

// Modal functionality
const modal = document.getElementById("quoteModal");
const btn = document.getElementById("quoteButton");
const span = document.getElementsByClassName("close")[0];

btn.onclick = function() {
    modal.style.display = "block";
}

span.onclick = function() { 
    modal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Form 
document.getElementById("quoteForm").addEventListener("submit", function(event) {
    event.preventDefault();
    console.log("Formulario de cotización enviado");
    modal.style.display = "none";
});

// Carousel 
document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector('.carousel-inner');
    const items = document.querySelectorAll('.carousel-item');
    const prevBtn = document.querySelector('.carousel-control-prev');
    const nextBtn = document.querySelector('.carousel-control-next');
    let currentIndex = 0;

    function showSlide(index) {
        if (index < 0) {
            currentIndex = items.length - 3;
        } else if (index > items.length - 3) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }
        const translateX = -currentIndex * (100 / 3) + '%';
        carousel.style.transform = 'translateX(' + translateX + ')';
    }

    prevBtn.addEventListener('click', function(e) {
        e.preventDefault();
        showSlide(currentIndex - 1);
    });

    nextBtn.addEventListener('click', function(e) {
        e.preventDefault();
        showSlide(currentIndex + 1);
    });

    
    setInterval(function() {
        showSlide(currentIndex + 1);
    }, 5000); 
});



// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAgxChGVwYwkK3Ldp7k3ACZLrO2jM09Wrw",
  authDomain: "insumos-mana.firebaseapp.com",
  projectId: "insumos-mana",
  storageBucket: "insumos-mana.firebasestorage.app",
  messagingSenderId: "866373101046",
  appId: "1:866373101046:web:4b41c91d6762eb614d93d7",
  measurementId: "G-FSZP6P480C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);