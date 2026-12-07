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

function initializeAutoCarousel(carousel, trackSelector, cardSelector, advanceByVisibleSet) {
    if (!carousel) {
        return;
    }

    var track = carousel.querySelector(trackSelector);
    if (!track) {
        return;
    }

    var cards = Array.from(track.querySelectorAll(cardSelector));

    if (!cards.length) {
        return;
    }

    var rotationPaused = reducedMotion.matches;
    var rotationHovered = false;
    var rotationFocused = false;
    var rotationTimer = null;
    var rotationDirection = 1;

    function getStepDistance() {
        var gap = parseFloat(window.getComputedStyle(track).gap) || 0;
        var step = cards[0].getBoundingClientRect().width + gap;
        var visibleCount = advanceByVisibleSet ? Math.max(1, Math.round(track.clientWidth / step)) : 1;
        return step * visibleCount;
    }

    function move(direction) {
        track.scrollBy({
            left: direction * getStepDistance(),
            behavior: reducedMotion.matches ? 'auto' : 'smooth'
        });
    }

    function advance() {
        var maxScroll = track.scrollWidth - track.clientWidth;
        var target = track.scrollLeft + rotationDirection * getStepDistance();

        if (target >= maxScroll - 1) {
            target = maxScroll;
            rotationDirection = -1;
        } else if (target <= 1) {
            target = 0;
            rotationDirection = 1;
        }

        track.scrollTo({
            left: target,
            behavior: reducedMotion.matches ? 'auto' : 'smooth'
        });
    }

    function refreshRotation() {
        window.clearInterval(rotationTimer);
        var isPaused = rotationPaused || rotationHovered || rotationFocused || reducedMotion.matches;

        if (isPaused) {
            return;
        }

        rotationTimer = window.setInterval(advance, 2500);
    }

    track.addEventListener('keydown', function(event) {
        if (event.code === 'Space') {
            event.preventDefault();
            rotationPaused = !rotationPaused;
            rotationHovered = false;
            rotationFocused = false;
            refreshRotation();
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            move(event.key === 'ArrowRight' ? 1 : -1);
        }
    });

    carousel.addEventListener('pointerenter', function() {
        rotationHovered = true;
        refreshRotation();
    });

    carousel.addEventListener('pointerleave', function() {
        rotationHovered = false;
        refreshRotation();
    });

    carousel.addEventListener('focusin', function() {
        rotationFocused = true;
        refreshRotation();
    });

    carousel.addEventListener('focusout', function(event) {
        if (!carousel.contains(event.relatedTarget)) {
            rotationFocused = false;
            refreshRotation();
        }
    });

    reducedMotion.addEventListener('change', function(event) {
        rotationPaused = event.matches;
        refreshRotation();
    });
    refreshRotation();
}

initializeAutoCarousel(
    document.querySelector('.credential-carousel'),
    '.credentials-track',
    '.credential-card'
);
initializeAutoCarousel(
    document.querySelector('.project-carousel'),
    '.projects-track',
    '.project-card',
    true
);
