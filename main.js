document.addEventListener('DOMContentLoaded', () => {
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const closeBtnMobile = document.querySelector('.close-btn-mobile');
    const body = document.querySelector('body');

    mobileNavToggle.addEventListener('click', () => {
        mobileNav.classList.add('open');
        body.style.overflow = 'hidden';
    });

    closeBtnMobile.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        body.style.overflow = 'auto';
    });

    const dropdownToggles = document.querySelectorAll('.mobile-nav .dropdown > a');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const parentLi = toggle.parentElement;
            parentLi.classList.toggle('open');
        });
    });

    const navLinks = document.querySelectorAll('.mobile-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('open');
            body.style.overflow = 'auto';
        });
    });

    const callModalBtn = document.querySelector('#call-modal-btn');
    const callModal = document.querySelector('#call-modal');
    const closeModalBtn = document.querySelector('.modal .close-btn');

    if (callModalBtn) {
        callModalBtn.addEventListener('click', (e) => {
            e.preventDefault();
            callModal.style.display = 'block';
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            callModal.style.display = 'none';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === callModal) {
            callModal.style.display = 'none';
        }
    });
});
