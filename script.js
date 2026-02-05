// Mobile Navigation
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
        spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
        spans[2].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translate(5px, -5px)' : 'none';
    });
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle?.querySelectorAll('span');
        if (spans) {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    setTimeout(() => {
        toast.classList.remove('show');
    }, 5000);
}

// Download Resume Function - Opens PDF after download
function downloadResume(event) {
    event.preventDefault();
    const resumeLink = event.currentTarget.href;
    const fileName = 'Namratha_Resume.pdf';
    
    // Create a temporary anchor to trigger download
    const link = document.createElement('a');
    link.href = resumeLink;
    link.download = fileName;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Open PDF in new tab after a short delay
    setTimeout(() => {
        window.open(resumeLink, '_blank');
    }, 500);
    
    showToast('Resume downloaded successfully! Opening PDF...', 'success');
}

// Contact Form - Sends to namrathareddy353@gmail.com
const contactForm = document.getElementById('contactForm');
const YOUR_EMAIL = 'namrathareddy353@gmail.com';
const EMAILJS_SERVICE_ID = 'service_d75g1i8';
const EMAILJS_TEMPLATE_ID = 'template_co6swjd';
const EMAILJS_PUBLIC_KEY = '38zyUFVP8UwHQGxun';

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Show loading state
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        
        
        // Formspree success handling
document.getElementById('contactForm').addEventListener('submit', function(e) {
    const btn = document.querySelector('.btn-submit');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;
});

// Listen for Formspree redirect/success
window.addEventListener('load', function() {
    if (window.location.hash === '#contact' && new URLSearchParams(window.location.search).get('_formspree_success') === 'true') {
        showSuccessToast();
    }
});

function showSuccessToast() {
    const toast = document.getElementById('successToast');
    toast.style.display = 'block';
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.style.display = 'none', 300);
    }, 4000);
}


// Scroll animations
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, i * 80);
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-category, .project-card, .timeline-item, .certificate-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Typing effect
const subtitle = document.querySelector('.hero-subtitle');
if (subtitle) {
    const text = subtitle.textContent;
    subtitle.textContent = '';
    let i = 0;
    function typeWriter() {
        if (i < text.length) {
            subtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 80);
        }
    }
    window.addEventListener('load', () => setTimeout(typeWriter, 600));
}

// Footer year
const footerYear = document.querySelector('.footer-content p');
if (footerYear) footerYear.textContent = `© ${new Date().getFullYear()} Namratha B M. All rights reserved.`;

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.style.background = window.scrollY > 50 
            ? 'rgba(15, 10, 30, 0.98)' 
            : 'rgba(15, 10, 30, 0.9)';
    }
});
