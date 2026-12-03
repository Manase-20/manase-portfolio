// =========================================================
// 1. Dark / Light Mode Toggle (Synced Desktop & Mobile)
// =========================================================
const themeToggleDesktop = document.getElementById('theme-toggle');
const themeToggleMobile = document.getElementById('theme-toggle-mobile');
const body = document.body;

function updateThemeIcons(isDark) {
  [themeToggleDesktop, themeToggleMobile].forEach((btn) => {
    if (!btn) return;
    const icon = btn.querySelector('i');
    if (!icon) return;
    if (isDark) {
      icon.classList.remove('fa-moon');
      icon.classList.add('fa-sun');
    } else {
      icon.classList.remove('fa-sun');
      icon.classList.add('fa-moon');
    }
  });
}

// Cek preferensi user di localStorage saat halaman dimuat
if (localStorage.getItem('theme') === 'dark') {
  body.setAttribute('data-theme', 'dark');
  updateThemeIcons(true);
}

function toggleTheme() {
  const isCurrentlyDark = body.getAttribute('data-theme') === 'dark';
  if (isCurrentlyDark) {
    body.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
    updateThemeIcons(false);
  } else {
    body.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
    updateThemeIcons(true);
  }
}

if (themeToggleDesktop) themeToggleDesktop.addEventListener('click', toggleTheme);
if (themeToggleMobile) themeToggleMobile.addEventListener('click', toggleTheme);

// =========================================================
// 2. Responsive Hamburger Menu Toggle & Accessibility
// =========================================================
const hamburger = document.getElementById('hamburger-btn');
const navLinks = document.getElementById('nav-links');

function closeMobileMenu() {
  if (!navLinks || !hamburger) return;
  navLinks.classList.remove('active');
  hamburger.classList.remove('is-active');
  hamburger.setAttribute('aria-expanded', 'false');
}

if (hamburger && navLinks) {
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle('active');
    hamburger.classList.toggle('is-active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Tutup menu saat link navigasi diklik
  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Tutup menu jika pengguna mengetuk area di luar navbar
  document.addEventListener('click', (e) => {
    if (
      navLinks.classList.contains('active') &&
      !navLinks.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      closeMobileMenu();
    }
  });

  // Tutup menu dengan tombol Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });
}

// =========================================================
// 3. Scroll Reveal Animation (IntersectionObserver + Fallback)
// =========================================================
const revealElements = document.querySelectorAll('.section-reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('active'));
}

// =========================================================
// 4. Scroll Progress Bar, Active Nav Spy & Back-to-Top
// =========================================================
const scrollProgress = document.getElementById('scroll-progress');
const navbar = document.getElementById('navbar');
const backToTopBtn = document.getElementById('back-to-top');
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a.nav-link');

function handleScrollEffects() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  // Progress bar width
  if (scrollProgress && docHeight > 0) {
    const scrolled = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = `${scrolled}%`;
  }

  // Navbar shadow on scroll
  if (navbar) {
    navbar.classList.toggle('scrolled', scrollTop > 20);
  }

  // Back to top button visibility
  if (backToTopBtn) {
    backToTopBtn.classList.toggle('show', scrollTop > 400);
  }

  // Active nav link highlight (ScrollSpy)
  let currentId = '';
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 130;
    if (scrollTop >= sectionTop) {
      currentId = section.getAttribute('id');
    }
  });

  navAnchors.forEach((a) => {
    a.classList.remove('active');
    if (currentId && a.getAttribute('href') === `#${currentId}`) {
      a.classList.add('active');
    }
  });
}

window.addEventListener('scroll', handleScrollEffects, { passive: true });
handleScrollEffects();

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// =========================================================
// 5. Interactive Hero Role Typing Effect
// =========================================================
const typingEl = document.getElementById('typing-role');
if (typingEl) {
  const roles = [
    'Full Stack Web Developer',
    'Junior Web Programmer (BNSP)',
    'Laravel & SQL Enthusiast',
    'Informatics Engineering Graduate',
  ];
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = false;

  function typeLoop() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      charIndex--;
      typingEl.textContent = currentRole.substring(0, charIndex);
    } else {
      charIndex++;
      typingEl.textContent = currentRole.substring(0, charIndex);
    }

    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    }

    setTimeout(typeLoop, delay);
  }

  setTimeout(typeLoop, 2200);
}

// =========================================================
// 6. Interactive Project Category Filter
// =========================================================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const selected = btn.getAttribute('data-filter');
    projectCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      if (selected === 'all' || category === selected) {
        card.classList.remove('hidden-card');
      } else {
        card.classList.add('hidden-card');
      }
    });
  });
});

// =========================================================
// 7. Contact Form Submission (Existing Google Apps Script)
// =========================================================
const scriptURL =
  'https://script.google.com/macros/s/AKfycbzJABqMqVHIwkpVXyZAxTQcxg1W4_dlXcxXOzQjWMa-l5Uw1nyDZi1TyPFLFq0Yg_H63A/exec';
const form = document.forms['contact-form'];
const btnSend = document.querySelector('.btn-send');
const formAlert = document.querySelector('.form-alert');

if (form && btnSend && formAlert) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const originalBtnText = btnSend.innerHTML;
    btnSend.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
    btnSend.disabled = true;

    fetch(scriptURL, { method: 'POST', body: new FormData(form) })
      .then(() => {
        form.reset();
        formAlert.classList.remove('d-none');
        btnSend.innerHTML = originalBtnText;
        btnSend.disabled = false;

        setTimeout(() => {
          formAlert.classList.add('d-none');
        }, 5000);
      })
      .catch((error) => {
        console.error('Error!', error.message);
        alert('Gagal mengirim pesan. Silakan coba lagi.');
        btnSend.innerHTML = originalBtnText;
        btnSend.disabled = false;
      });
  });
}
