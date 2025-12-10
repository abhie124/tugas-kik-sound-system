// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
    mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
});

// Lightbox Gallery
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.getAttribute('data-img');
        lightboxImg.src = imgSrc;
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });

            if (mobileMenu.style.display === 'block') {
                mobileMenu.style.display = 'none';
            }
        }
    });
});

// Scroll Reveal
const fadeElements = document.querySelectorAll('.fade-in');

const fadeInOnScroll = () => {
    fadeElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < window.innerHeight - elementVisible) {
            el.classList.add('appear');
        }
    });
};

window.addEventListener('scroll', fadeInOnScroll);
window.addEventListener('load', fadeInOnScroll);

// ===============================
// FORM KIRIM PESAN KE WHATSAPP
// ===============================

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = contactForm.querySelector('input[placeholder="Nama Lengkap"]').value;
    const email = contactForm.querySelector('input[placeholder="Email"]').value;
    const phone = contactForm.querySelector('input[placeholder="Nomor Telepon"]').value;
    const message = contactForm.querySelector('textarea[placeholder="Pesan Anda"]').value;

    const whatsappNumber = "6285353222333"; // GANTI NOMOR KAMU

    const text =
        `Halo, saya ingin menghubungi SoundPro.%0A%0A` +
        `Nama: ${name}%0A` +
        `Email: ${email}%0A` +
        `Telepon: ${phone}%0A` +
        `Pesan:%0A${message}`;

    const waURL = `https://wa.me/${whatsappNumber}?text=${text}`;

    window.open(waURL, "_blank");

    contactForm.reset();
});
