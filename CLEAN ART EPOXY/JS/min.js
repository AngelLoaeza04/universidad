// ==================== SPLASH SCREEN OPTIMIZADO (sin mousemove, con requestAnimationFrame) ====================
document.addEventListener('DOMContentLoaded', function () {
    const splashScreen = document.getElementById('splashScreen');
    let hasHidden = false;
    const isMobile = window.innerWidth <= 768;

    const hideSplash = () => {
        if (hasHidden) return;
        hasHidden = true;
        
        // Usamos requestAnimationFrame para evitar forced reflow
        requestAnimationFrame(() => {
            gsap.to(splashScreen, {
                duration: 0.4,
                opacity: 0,
                ease: 'power2.inOut',
                onComplete: () => {
                    splashScreen.classList.add('hidden');
                    splashScreen.style.display = 'none';
                }
            });
            
            gsap.from('header', { duration: 0.5, opacity: 0, y: -20, ease: 'power2.out' });
            gsap.from('main', { duration: 0.5, opacity: 0, y: 20, ease: 'power2.out', delay: 0.1 });
            gsap.from('footer', { duration: 0.4, opacity: 0, y: 15, ease: 'power2.out', delay: 0.15 });
        });
        
        document.removeEventListener('click', hideSplash);
        document.removeEventListener('touchstart', hideSplash);
    };

    // Animaciones de entrada
    gsap.to('.splash-logo', { duration: isMobile ? 0.5 : 0.7, opacity: 1, y: -15, ease: 'back.out(0.8)', delay: 0.2 });
    gsap.to('.splash-title', { duration: 0.6, opacity: 1, y: 0, ease: 'power2.out', delay: 0.4 });
    gsap.to('.splash-subtitle', { duration: 0.6, opacity: 1, y: 0, ease: 'power2.out', delay: 0.6 });
    gsap.to('.loader-bar', { duration: 1.8, width: '100%', ease: 'power1.inOut', delay: 0.8 });

    document.addEventListener('click', hideSplash);
    document.addEventListener('touchstart', hideSplash);
    setTimeout(() => { if (!hasHidden) hideSplash(); }, 2500);
});

// ==================== MENÚ HAMBURGUESA (optimizado, sin reflow innecesario) ====================
document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const overlay = document.querySelector('.menu-overlay');

    if (!hamburger || !navMenu || !overlay) return;

    const isMobile = () => window.innerWidth <= 768;
    let isMenuOpen = false;

    const closeMenu = () => {
        if (!isMenuOpen) return;
        isMenuOpen = false;
        navMenu.classList.remove('active');
        overlay.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    const openMenu = () => {
        if (isMenuOpen) return;
        isMenuOpen = true;
        navMenu.classList.add('active');
        overlay.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    };

    hamburger.addEventListener('click', (e) => {
        e.preventDefault();
        if (isMenuOpen) closeMenu();
        else openMenu();
    });

    document.querySelectorAll('.nav-menu a').forEach(link => link.addEventListener('click', closeMenu));
    overlay.addEventListener('click', closeMenu);
    window.addEventListener('resize', () => { if (!isMobile()) closeMenu(); });
});

// ==================== SCROLL ANIMATIONS (Intersection Observer eficiente) ====================
document.addEventListener('DOMContentLoaded', function () {
    const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };
    const elements = document.querySelectorAll('[class*="scroll-"]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    elements.forEach(el => observer.observe(el));
});

// ==================== SWIPER (solo si existe) ====================
if (typeof Swiper !== 'undefined' && document.querySelector('.services-swiper')) {
    new Swiper('.services-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: { delay: 5000, disableOnInteraction: false },
        pagination: { el: '.swiper-pagination', clickable: true, dynamicBullets: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
        breakpoints: {
            480: { slidesPerView: 1 },
            640: { slidesPerView: 1.2 },
            768: { slidesPerView: 1.5 },
            1024: { slidesPerView: 2 },
            1280: { slidesPerView: 2.2 }
        }
    });
}

// ==================== FORMULARIO WHATSAPP (solo si existe) ====================
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('whatsappForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const fullName = document.getElementById('fullName')?.value || '';
            const email = document.getElementById('email')?.value || '';
            const phone = document.getElementById('phone')?.value || '';
            const message = document.getElementById('message')?.value || '';
            const url = `https://wa.me/525541429721?text=${encodeURIComponent(`¡Hola! Soy *${fullName}*\n\n📧 Email: ${email}\n📱 Teléfono: ${phone}\n\n📋 *Proyecto:*\n${message}\n\nEspero tu respuesta. ¡Gracias!`)}`;
            window.open(url, '_blank');
        });
    }
});