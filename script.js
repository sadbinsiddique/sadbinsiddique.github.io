var navbar = document.querySelector('.navbar');
var scrollButton = document.querySelector('.scroll-up-btn');
var menu = document.querySelector('#primary-menu');
var menuToggle = document.querySelector('.menu-toggle');
var printButton = document.querySelector('.download-cv');
var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateScrollState() {
    navbar.classList.toggle('sticky', window.scrollY > 20);
    scrollButton.classList.toggle('show', window.scrollY > 500);
}

function closeMenu() {
    menu.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    menuToggle.querySelector('i').classList.remove('active');
}

window.addEventListener('scroll', updateScrollState, { passive: true });
updateScrollState();

scrollButton.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: reducedMotion.matches ? 'auto' : 'smooth'
    });
});

printButton.addEventListener('click', function() {
    window.print();
});

menuToggle.addEventListener('click', function() {
    var isOpen = menu.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    menuToggle.querySelector('i').classList.toggle('active', isOpen);
});

menu.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeMenu();
    }
});

document.querySelector('#current-year').textContent = new Date().getFullYear();
