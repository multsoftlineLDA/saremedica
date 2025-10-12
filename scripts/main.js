// This file handles general UI interactions like the mobile menu and scroll animations.

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Feather Icons
    feather.replace();

    // --- Mobile Menu Logic ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        // Toggle menu on button click
        mobileMenuButton.addEventListener('click', (e) => {
            e.stopPropagation(); // Impede que o clique se propague para o document
            toggleMenu();
        });

        // Click outside to close functionality
        document.addEventListener('click', (e) => {
            // Se o menu está aberto e o clique foi fora do menu
            if (!mobileMenu.classList.contains('hidden') && !mobileMenu.contains(e.target)) {
                toggleMenu();
            }
        });
    }

    // Close mobile menu when a link inside it is clicked
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            if (!mobileMenu.classList.contains('hidden')) {
                toggleMenu();
            }
        });
    });

    /**
     * Toggles the mobile menu visibility and the button's active state.
     */
    function toggleMenu() {
        mobileMenu.classList.toggle('hidden');
        mobileMenuButton.classList.toggle('active');
    }
    
    // --- Scroll Animations Logic ---
    const scrollElements = document.querySelectorAll('.scroll-animation');
    
    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.25)) {
                el.classList.add('visible');
            }
        });
    };

    // Initial check on page load
    handleScrollAnimation();
    
    // Add scroll event listener
    window.addEventListener('scroll', handleScrollAnimation);
});

