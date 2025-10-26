// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Button click handlers
document.querySelector('.btn-primary').addEventListener('click', () => {
    alert('Browse our catalog!');
});

document.querySelector('.btn-secondary').addEventListener('click', () => {
    alert('Learn more about Mahakal!');
});

// Add animation on scroll for feature items
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});
function initMap() {
    // Base location - Chaudhary Market, Ghorasahan
    const mahakalStore = { lat: 26.6466, lng: 84.6914 };

    // Create map
    const map = new google.maps.Map(document.getElementById("map"), {
        center: mahakalStore,
        zoom: 14,
        mapId: "mahakalMap",
        disableDefaultUI: false,
        mapTypeControl: true,
    });

    // Main store marker
    const storeMarker = new google.maps.Marker({
        position: mahakalStore,
        map,
        title: "Mahakal Household Items",
    });

    // Sample customer locations (you can add more)
    const customers = [
        { name: "Customer 1", lat: 26.6485, lng: 84.6930 },
        { name: "Customer 2", lat: 26.6438, lng: 84.6895 },
        { name: "Customer 3", lat: 26.6452, lng: 84.6952 },
    ];

    // Add customer markers
    customers.forEach(customer => {
        new google.maps.Marker({
            position: { lat: customer.lat, lng: customer.lng },
            map,
            title: customer.name,
            icon: {
                url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png"
            }
        });
    });

    // Add click event to zoom in
    map.addListener("click", () => {
        map.setZoom(17);
        map.setCenter(mahakalStore);
    });
}


// JavaScript for call button interaction
document.getElementById("callButton").addEventListener("click", function () {
    const confirmCall = confirm("Do you want to call Mahakal Household Items?");
    if (confirmCall) {
        // Opens the phone dialer
        window.location.href = "tel:+91 8709291409";
    }
});
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

// Add click event to toggle menu
hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Elements

// Toggle menu when hamburger clicked
hamburger.addEventListener('click', (e) => {
    e.stopPropagation();           // prevent the click from bubbling to document
    navLinks.classList.toggle('show');
});

// Close menu when any nav link is clicked (improves UX)
navLinks.addEventListener('click', (e) => {
    const target = e.target;
    if (target.tagName === 'A') {
        navLinks.classList.remove('show');
    }
});

// Close menu when clicking/tapping anywhere outside the nav
const closeIfOutside = (e) => {
    // if menu not open, nothing to do
    if (!navLinks.classList.contains('show')) return;

    // If click/touch is inside the nav, do nothing
    if (nav.contains(e.target)) return;

    // Otherwise close menu
    navLinks.classList.remove('show');
};

// Listen for mouse clicks and touch events
document.addEventListener('click', closeIfOutside);
document.addEventListener('touchstart', closeIfOutside);

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('show')) {
        navLinks.classList.remove('show');
    }
});



