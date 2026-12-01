/**
 * SHIGAGO Luxury E-Commerce Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Hero Swiper (only when the CDN library is available)
    if (typeof Swiper !== 'undefined') {
        new Swiper('.heroSwiper', {
            loop: true,
            effect: 'fade',
            speed: 1000,
            autoplay: { delay: 5000, disableOnInteraction: false },
            pagination: { el: '.swiper-pagination', clickable: true },
        });
    }

    // Theme Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', nextTheme);
            themeToggleBtn.querySelector('i').className = nextTheme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
        });
    }

    // Cart Drawer Controls
    const cartTrigger = document.getElementById('cart-trigger');
    const closeCart = document.getElementById('close-cart');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartBackdrop = document.getElementById('cart-backdrop');

    if (cartTrigger && cartDrawer && cartBackdrop) {
        cartTrigger.addEventListener('click', () => {
            cartDrawer.classList.add('active');
            cartBackdrop.classList.add('active');
        });
    }

    const closeBag = () => {
        if (cartDrawer) cartDrawer.classList.remove('active');
        if (cartBackdrop) cartBackdrop.classList.remove('active');
    };

    if (closeCart) closeCart.addEventListener('click', closeBag);
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeBag);

    // Global Search Modal
    const searchTrigger = document.getElementById('search-trigger');
    const closeSearch = document.getElementById('close-search');
    const searchOverlay = document.getElementById('search-overlay');

    if (searchTrigger && searchOverlay) {
        searchTrigger.addEventListener('click', () => searchOverlay.classList.add('active'));
    }
    if (closeSearch && searchOverlay) {
        closeSearch.addEventListener('click', () => searchOverlay.classList.remove('active'));
    }

    // Mobile Navigation Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
});

// Add to Cart Interactivity
let totalCartItems = 1;
function addToCart(id) {
    totalCartItems++;
    document.getElementById('cart-count').textContent = totalCartItems;
    document.getElementById('cart-drawer-count').textContent = totalCartItems;
    
    // Notification Banner
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #E60023;
        color: #FFF;
        padding: 12px 24px;
        border-radius: 4px;
        font-size: 0.8rem;
        font-weight: 700;
        letter-spacing: 1px;
        z-index: 4000;
        box-shadow: 0 10px 20px rgba(230,0,35,0.4);
    `;
    toast.textContent = "ITEM ADDED TO YOUR BAG";
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}