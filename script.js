/**
 * Cheryl's Personal Portfolio - JavaScript
 * Interactive Features, Themes (Macaron Pink, Cinnamoroll Cloud, Dreamy Night)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Current Year in Footer
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 2. Theme Toggle (Baby Macaron Pink 🎀 -> Cinnamoroll Cloud ☁️ -> Dreamy Night 🌙)
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeLabel = document.getElementById('theme-label');
  const htmlRoot = document.documentElement;

  const themes = [
    { id: 'macaron', name: 'Baby Pink', icon: '🎀' },
    { id: 'cinnamoroll', name: 'Cinnamoroll', icon: '☁️' },
    { id: 'dark', name: 'Night', icon: '🌙' }
  ];

  function updateThemeUI(themeId) {
    const currentThemeObj = themes.find(t => t.id === themeId) || themes[0];
    htmlRoot.setAttribute('data-theme', currentThemeObj.id);
    localStorage.setItem('theme', currentThemeObj.id);

    // Determine the next theme for button label
    const currentIndex = themes.findIndex(t => t.id === currentThemeObj.id);
    const nextIndex = (currentIndex + 1) % themes.length;
    const nextThemeObj = themes[nextIndex];

    if (themeIcon) {
      themeIcon.textContent = currentThemeObj.icon;
    }
    if (themeLabel) {
      themeLabel.textContent = currentThemeObj.name;
    }
    if (themeToggle) {
      themeToggle.setAttribute('title', `Current: ${currentThemeObj.name}. Click to switch to ${nextThemeObj.name} ${nextThemeObj.icon}`);
    }
  }

  // Load saved theme or default to baby macaron pink
  const savedTheme = localStorage.getItem('theme') || 'macaron';
  updateThemeUI(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme') || 'macaron';
      const currentIndex = themes.findIndex(t => t.id === currentTheme);
      const nextIndex = (currentIndex + 1) % themes.length;
      updateThemeUI(themes[nextIndex].id);
    });
  }

  // 3. Mobile Navigation Toggle
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navLinks = document.getElementById('nav-links');

  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      hamburgerBtn.classList.toggle('active');
    });

    // Close mobile nav when clicking any link
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburgerBtn.classList.remove('active');
      });
    });
  }

  // 4. Typewriter Effect in Hero
  const typewriterElement = document.getElementById('typewriter');
  if (typewriterElement) {
    const words = [
      'Baby Macaron Pink Aesthetic 🎀',
      'Cinnamoroll Cloud Dreams ☁️',
      'Creative Web Explorer ✨',
      'Front-End & UI Design 💻',
      'Sweet Code & Pastel Vibes 🌸'
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 90;
    const deletingSpeed = 45;
    const delayBetweenWords = 1800;

    function type() {
      const currentWord = words[wordIndex];

      if (isDeleting) {
        typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
      }

      let timeout = isDeleting ? deletingSpeed : typingSpeed;

      if (!isDeleting && charIndex === currentWord.length) {
        timeout = delayBetweenWords;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        timeout = 400;
      }

      setTimeout(type, timeout);
    }

    type();
  }

  // 5. Active Navbar Link on Scroll
  const sections = document.querySelectorAll('section[id]');
  const allNavLinks = document.querySelectorAll('.nav-link');

  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        allNavLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll);
});
