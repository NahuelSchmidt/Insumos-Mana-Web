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

// Form submission
document.getElementById("quoteForm").addEventListener("submit", function(event) {
    event.preventDefault();
    console.log("Formulario de cotización enviado");
    modal.style.display = "none";
});

// Carousel functionality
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

    // Optional: Auto-play functionality
    setInterval(function() {
        showSlide(currentIndex + 1);
    }, 5000); // Change slide every 5 seconds
});