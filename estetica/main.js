document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Navbar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Intersection Observer para Animaciones (Fade-up)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up').forEach(element => {
        observer.observe(element);
    });

    // 3. Duplicar nodos para el Carrusel Infinito Perfecto
    // Servicios
    const servicesTrack = document.getElementById('services-track');
    const servicesCards = servicesTrack.innerHTML;
    servicesTrack.innerHTML += servicesCards; // Duplica el contenido

    // Galería
    const galleryTrack = document.getElementById('gallery-track');
    const galleryItems = galleryTrack.innerHTML;
    galleryTrack.innerHTML += galleryItems; // Duplica el contenido

});