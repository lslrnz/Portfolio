// ===== MOBILE MENU TOGGLE =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', navLinks.classList.contains('active'));
});

// ===== SLIDER FUNCTIONALITY =====
const slideIndex = {};

function showSlides(project) {
    const slides = document.querySelectorAll(`.slide-${project}`);
    if (!slides.length) return;
    if (slideIndex[project] === undefined) slideIndex[project] = 0;
    slides.forEach((slide, index) => {
        slide.classList.toggle("active", index === slideIndex[project]);
    });
}

function nextSlide(project) {
    const total = document.querySelectorAll(`.slide-${project}`).length;
    slideIndex[project] = ((slideIndex[project] || 0) + 1) % total;
    showSlides(project);
}

function prevSlide(project) {
    const total = document.querySelectorAll(`.slide-${project}`).length;
    slideIndex[project] = ((slideIndex[project] || 0) - 1 + total) % total;
    showSlides(project);
}

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        }
    });
});

// ===== SCROLL REVEAL ANIMATIONS =====
const revealElements = document.querySelectorAll('.reveal');

function revealOnScroll() {
    const windowHeight = window.innerHeight;
    const revealPoint = 100;

    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        element.classList.toggle('active', elementTop < windowHeight - revealPoint);
    });
}

// ===== BACK TO TOP BUTTON =====
const backToTopBtn = document.createElement('a');
backToTopBtn.href = '#';
backToTopBtn.classList.add('back-to-top');
backToTopBtn.innerHTML = '↑';
backToTopBtn.setAttribute('aria-label', 'Back to top');
document.body.appendChild(backToTopBtn);

// Project Filter Functionality
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

// Add click event listeners to filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    
    // Remove active class from all buttons
    filterBtns.forEach(b => b.classList.remove('active'));
    // Add active class to clicked button
    btn.classList.add('active');
    
    // Handle filtering
    projectCards.forEach(card => {
      const projectType = card.dataset.projectType;
      
      if (filter === 'all') {
        card.style.display = 'block';
      } else if (filter === projectType) {
        card.style.display = 'block';
        
        // Smooth scroll to the project after a slight delay
        setTimeout(() => {
          card.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }, 100);
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ===== DARK/LIGHT MODE TOGGLE =====
const themeToggle = document.getElementById('theme-toggle');
const lightIcon = document.querySelector('.light-icon');
const darkIcon = document.querySelector('.dark-icon');

function applyTheme(isLight) {
  document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
  
  // Update button icons
  lightIcon.style.display = isLight ? 'none' : 'inline';
  darkIcon.style.display = isLight ? 'inline' : 'none';
  
  // Update meta tag
  document.querySelector('meta[name="color-scheme"]').content = isLight ? 'light' : 'dark';
}

// Initialize theme
function initializeTheme() {
  const savedTheme = localStorage.getItem('theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const initialTheme = savedTheme || (prefersLight ? 'light' : 'dark');
  
  applyTheme(initialTheme === 'light');
}

// Toggle theme
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    applyTheme(currentTheme !== 'light');
  });
  
  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', e => {
    if (!localStorage.getItem('theme')) {
      applyTheme(e.matches);
    }
  });
}

// ===== CONTACT FORM HANDLING =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    const formStatus = document.createElement('p');
    formStatus.className = 'form-status';
    contactForm.appendChild(formStatus);
    
    // Disable button and show loading state
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    
    try {
      const formData = new FormData(contactForm);
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        formStatus.textContent = 'Message sent successfully!';
        formStatus.style.color = 'var(--success-color, #4CAF50)';
        contactForm.reset();
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error:', error);
      formStatus.textContent = 'Oops! There was a problem sending your message.';
      formStatus.style.color = 'var(--error-color, #f44336)';
    } finally {
      submitButton.textContent = originalButtonText;
      submitButton.disabled = false;
      
      // Remove status message after 5 seconds
      setTimeout(() => {
        formStatus.remove();
      }, 5000);
    }
  });
}

// ===== EVENT LISTENERS =====
document.addEventListener("DOMContentLoaded", () => {
    showSlides(0);
    showSlides(1);
    initializeTheme();
});

window.addEventListener('scroll', () => {
    revealOnScroll();
    backToTopBtn.classList.toggle('visible', window.scrollY > 500);
});

// Initial check
revealOnScroll();


document.addEventListener("DOMContentLoaded", () => {
    showSlides(0);
    showSlides(1);
    showSlides(2);
    initializeTheme();
});