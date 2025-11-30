// script.js -- mobile menu, smooth scroll, scroll progress, contact validation

document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.getElementById('menu-button');
  const navLinks = document.getElementById('nav-links');
  const links = navLinks ? navLinks.querySelectorAll('a') : [];
  const progressBar = document.getElementById('scroll-progress');
  const clickSound = document.getElementById('click-sound');

  // Toggle mobile menu
  function toggleMenu() {
    if (!navLinks || !menuButton) return;
    const isOpen = navLinks.classList.toggle('show');
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.innerHTML = isOpen ? '✕' : '☰';
  }

  menuButton && menuButton.addEventListener('click', toggleMenu);

  // Close menu when a nav link is clicked (mobile)
  links.forEach(a => {
    a.addEventListener('click', (e) => {
      // smooth scroll to section instead of default jump
      const href = a.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      // close if open (mobile UX)
      if (navLinks.classList.contains('show')) toggleMenu();
    });

    // optional hover sound
    a.addEventListener('mouseenter', () => {
      if (clickSound) {
        try {
          clickSound.currentTime = 0;
          clickSound.play().catch(()=>{});
        } catch (err) {}
      }
    });
  });

  // Close menu automatically if window resized to desktop width
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && navLinks && navLinks.classList.contains('show')) {
      navLinks.classList.remove('show');
      if (menuButton) {
        menuButton.setAttribute('aria-expanded', false);
        menuButton.innerHTML = '☰';
      }
    }
  });

  // Scroll progress bar
  function updateProgress() {
    const scrolled = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrolled / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress);
  updateProgress(); // init on load

  // Contact form simple validation + mock submit
  const contactForm = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  if (contactForm && formMessage) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();

      if (!name || !email) {
        formMessage.textContent = 'Please fill out required fields.';
        formMessage.style.color = 'tomato';
        if (!name) document.getElementById('name').focus();
        else document.getElementById('email').focus();
        return;
      }

      // fake submit
      formMessage.textContent = 'Thank you! Your message has been received.';
      formMessage.style.color = '#8be9b6';
      contactForm.reset();
    });
  }

  // set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
