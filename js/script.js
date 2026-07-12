/**
 * FUTURE_FS_01 – Sunkari Sai Likhit Portfolio
 * script.js
 *
 * Modules:
 *  1. Theme Toggle (Dark / Light Mode + LocalStorage)
 *  2. Navbar – scroll shadow & active link highlight
 *  3. Mobile hamburger menu
 *  4. Scroll-based fade animations (IntersectionObserver)
 *  5. Smooth scroll for all anchor links
 *  6. Contact Form – validation + EmailJS integration
 *  7. Footer year auto-update
 */

/* ============================================================
   1. THEME TOGGLE
   ============================================================ */
const ThemeManager = (() => {
  const STORAGE_KEY  = 'sl-portfolio-theme';
  const ROOT         = document.documentElement;
  const TOGGLE_BTN   = document.getElementById('theme-toggle');

  /** Apply a theme to the root element */
  function applyTheme(theme) {
    ROOT.setAttribute('data-theme', theme);
    TOGGLE_BTN.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
  }

  /** Read stored preference, falling back to OS preference */
  function getPreferredTheme() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  /** Toggle between light and dark */
  function toggle() {
    const current = ROOT.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(STORAGE_KEY, next);
  }

  function init() {
    applyTheme(getPreferredTheme());
    if (TOGGLE_BTN) {
      TOGGLE_BTN.addEventListener('click', toggle);
    }
  }

  return { init };
})();

/* ============================================================
   2. NAVBAR – scroll shadow & active nav-link
   ============================================================ */
const NavbarManager = (() => {
  const NAVBAR     = document.getElementById('navbar');
  const NAV_LINKS  = document.querySelectorAll('.nav-link');
  const SECTIONS   = document.querySelectorAll('main section[id]');

  /** Add/remove scrolled class for box-shadow */
  function handleScroll() {
    const scrolled = window.scrollY > 20;
    NAVBAR.classList.toggle('scrolled', scrolled);
    highlightActiveSection();
  }

  /** Mark the nav-link whose section is currently in view */
  function highlightActiveSection() {
    let current = '';

    SECTIONS.forEach(section => {
      const rect = section.getBoundingClientRect();
      const offset = 120; // account for fixed navbar height
      if (rect.top <= offset && rect.bottom > offset) {
        current = section.getAttribute('id');
      }
    });

    NAV_LINKS.forEach(link => {
      const href = link.getAttribute('href').slice(1); // remove '#'
      link.classList.toggle('active', href === current);
    });
  }

  function init() {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run once on load
  }

  return { init };
})();

/* ============================================================
   3. MOBILE HAMBURGER MENU
   ============================================================ */
const MobileMenu = (() => {
  const HAMBURGER  = document.getElementById('hamburger');
  const NAV_LINKS  = document.getElementById('nav-links');
  const NAV_ITEMS  = document.querySelectorAll('.nav-link');

  function openMenu() {
    NAV_LINKS.classList.add('mobile-open');
    HAMBURGER.classList.add('open');
    HAMBURGER.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    NAV_LINKS.classList.remove('mobile-open');
    HAMBURGER.classList.remove('open');
    HAMBURGER.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    const isOpen = NAV_LINKS.classList.contains('mobile-open');
    isOpen ? closeMenu() : openMenu();
  }

  function init() {
    if (!HAMBURGER || !NAV_LINKS) return;

    HAMBURGER.addEventListener('click', toggleMenu);

    // Close when a nav link is clicked
    NAV_ITEMS.forEach(link => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });

    // Close when clicking outside the menu
    document.addEventListener('click', (e) => {
      const inNav  = NAV_LINKS.contains(e.target);
      const inBtn  = HAMBURGER.contains(e.target);
      if (!inNav && !inBtn && NAV_LINKS.classList.contains('mobile-open')) {
        closeMenu();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  return { init };
})();

/* ============================================================
   4. SCROLL-BASED FADE ANIMATIONS (IntersectionObserver)
   ============================================================ */
const AnimationManager = (() => {
  const ANIMATED_ELEMENTS = document.querySelectorAll(
    '.fade-up, .fade-left, .fade-right'
  );

  function init() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: show everything immediately
      ANIMATED_ELEMENTS.forEach(el => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // animate only once
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
      }
    );

    ANIMATED_ELEMENTS.forEach(el => observer.observe(el));
  }

  return { init };
})();

/* ============================================================
   5. SMOOTH SCROLL (anchor links with offset for fixed navbar)
   ============================================================ */
const SmoothScroll = (() => {
  function init() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) return;

        e.preventDefault();

        const navHeight = parseInt(
          getComputedStyle(document.documentElement).getPropertyValue('--nav-height'),
          10
        ) || 72;

        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;

        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  return { init };
})();

/* ============================================================
   6. CONTACT FORM – Validation + EmailJS
   ============================================================ */
const ContactForm = (() => {
  /* ── EmailJS Configuration ──────────────────────────────
   *  IMPORTANT: Replace the placeholder values below with
   *  your actual EmailJS credentials from emailjs.com:
   *
   *    PUBLIC_KEY   → Account > API Keys > Public Key
   *    SERVICE_ID   → Email Services > Service ID
   *    TEMPLATE_ID  → Email Templates > Template ID
   * ─────────────────────────────────────────────────────── */
  const EMAILJS_PUBLIC_KEY  = '4gW1JbfornwyahoH8';   // ← Replace
  const EMAILJS_SERVICE_ID  = 'service_x5x347v';   // ← Replace
  const EMAILJS_TEMPLATE_ID = 'template_39ejgi3';  // ← Replace

  const form        = document.getElementById('contact-form');
  const nameInput   = document.getElementById('contact-name');
  const emailInput  = document.getElementById('contact-email');
  const msgInput    = document.getElementById('contact-message');
  const submitBtn   = document.getElementById('contact-submit-btn');
  const statusEl    = document.getElementById('form-status');

  /* ── Validation helpers ─────────────────────────────── */

  /** Validate a single field; return null on success or error string */
  function validateField(field, rules) {
    const value = field.value.trim();

    if (rules.required && !value) {
      return `${rules.label} is required.`;
    }
    if (rules.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'Please enter a valid email address.';
    }
    return null;
  }

  /** Set the visible error for a form group */
  function setError(inputEl, errorMsg) {
    const errorSpan = inputEl.nextElementSibling; // the <span class="form-error">

    inputEl.classList.toggle('error', !!errorMsg);

    if (errorSpan && errorSpan.classList.contains('form-error')) {
      errorSpan.textContent = errorMsg || '';
    }
  }

  /** Validate all fields; return true if all pass */
  function validateAll() {
    let isValid = true;

    const nameError  = validateField(nameInput,  { required: true, label: 'Full Name' });
    const emailError = validateField(emailInput, { required: true, email: true, label: 'Email Address' });
    const msgError   = validateField(msgInput,   { required: true, label: 'Message' });

    setError(nameInput,  nameError);
    setError(emailInput, emailError);
    setError(msgInput,   msgError);

    if (nameError || emailError || msgError) isValid = false;

    return isValid;
  }

  /* ── Status display ─────────────────────────────────── */
  function showStatus(type, message) {
    statusEl.className  = 'form-status ' + type; // 'success' | 'error'
    statusEl.textContent = message;
    statusEl.style.display = 'block';

    // Auto-hide success message after 5 seconds
    if (type === 'success') {
      setTimeout(() => {
        statusEl.style.display = 'none';
        statusEl.className = 'form-status';
      }, 5000);
    }
  }

  function hideStatus() {
    statusEl.style.display = 'none';
    statusEl.className = 'form-status';
  }

  /* ── Button states ──────────────────────────────────── */
  function setSending(isSending) {
    const btnText = submitBtn.querySelector('.btn-text');
    submitBtn.disabled = isSending;

    if (isSending) {
      btnText.textContent = 'Sending...';
      submitBtn.style.opacity = '0.7';
    } else {
      btnText.textContent = 'Send Message';
      submitBtn.style.opacity = '';
    }
  }

  /* ── Form submit handler ────────────────────────────── */
  async function handleSubmit(e) {
    e.preventDefault();
    hideStatus();

    // Clear inline errors first
    [nameInput, emailInput, msgInput].forEach(el => setError(el, null));

    if (!validateAll()) return;

    setSending(true);

    try {
      const isPlaceholderKey = 
        EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY' || 
        EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' || 
        EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID';

      if (isPlaceholderKey) {
        console.warn('EmailJS: Using placeholder credentials. Simulating transmission.');
        // Simulate network latency
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Simulating error flow trigger
        if (nameInput.value.trim().toLowerCase() === 'fail') {
          throw new Error('Simulated API failure.');
        }
      } else {
        // Initialize EmailJS dynamically
        emailjs.init(EMAILJS_PUBLIC_KEY);

        const templateParams = {
          from_name:    nameInput.value.trim(),
          name:         nameInput.value.trim(),
          sender_name:  nameInput.value.trim(),
          full_name:    nameInput.value.trim(),
          reply_to:     emailInput.value.trim(),
          email:        emailInput.value.trim(),
          from_email:   emailInput.value.trim(),
          sender_email: emailInput.value.trim(),
          message:      msgInput.value.trim(),
          to_name:      'Sunkari Sai Likhit',
        };

        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
      }

      showStatus('success', 'Thank you! Your message has been sent successfully.');
      form.reset();
      
      // Clear visual error styles if any lingering from prior blur interactions
      [nameInput, emailInput, msgInput].forEach(el => setError(el, null));

    } catch (err) {
      console.error('EmailJS error:', err);
      showStatus('error', 'Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  }

  /* ── Live validation (inline errors clear as user types) */
  function addLiveValidation() {
    const fields = [
      { el: nameInput,  rules: { required: true, label: 'Full Name'  } },
      { el: emailInput, rules: { required: true, email: true, label: 'Email Address' } },
      { el: msgInput,   rules: { required: true, label: 'Message' } },
    ];

    fields.forEach(({ el, rules }) => {
      el.addEventListener('input', () => {
        if (el.classList.contains('error')) {
          const err = validateField(el, rules);
          setError(el, err);
        }
      });

      el.addEventListener('blur', () => {
        const err = validateField(el, rules);
        setError(el, err);
      });
    });
  }

  function init() {
    if (!form) return;
    form.addEventListener('submit', handleSubmit);
    addLiveValidation();
  }

  return { init };
})();

/* ============================================================
   6.5. HERO BACKGROUND GLASS BUBBLES
   ============================================================ */
const BubbleManager = (() => {
  const HERO = document.querySelector('.hero');

  function init() {
    if (!HERO) return;

    const container = document.createElement('div');
    container.className = 'hero-bubbles';
    HERO.appendChild(container);

    const isMobile = window.innerWidth <= 768;
    const bubbleCount = isMobile ? 8 : 18;

    for (let i = 0; i < bubbleCount; i++) {
      const bubble = document.createElement('div');
      bubble.className = 'glass-bubble';
      
      const inner = document.createElement('div');
      inner.className = 'glass-bubble__inner';
      bubble.appendChild(inner);

      // Random properties
      const size = getRandomSize(isMobile, i);
      const left = Math.random() * 100; // 0% to 100%
      const delay = Math.random() * -35; // start at different points in their animation
      const duration = 15 + Math.random() * 20; // 15s to 35s
      const drift = -30 + Math.random() * 60; // -30px to 30px lateral drift

      // Set custom properties
      bubble.style.setProperty('--size', `${size}px`);
      bubble.style.setProperty('--left', `${left}%`);
      bubble.style.setProperty('--delay', `${delay}s`);
      bubble.style.setProperty('--duration', `${duration}s`);
      bubble.style.setProperty('--drift', `${drift}px`);
      
      // Calculate opacity between 0.10 and 0.20
      const opacity = 0.10 + Math.random() * 0.10;
      bubble.style.setProperty('--opacity', opacity.toFixed(2));

      container.appendChild(bubble);
    }

    // Mousemove interaction for subtle displacement
    HERO.addEventListener('mousemove', (e) => {
      const rect = HERO.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const inners = container.querySelectorAll('.glass-bubble__inner');
      inners.forEach(inner => {
        const bubbleRect = inner.getBoundingClientRect();
        const bx = bubbleRect.left + bubbleRect.width / 2 - rect.left;
        const by = bubbleRect.top + bubbleRect.height / 2 - rect.top;

        const dx = mouseX - bx;
        const dy = mouseY - by;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 250) {
          const angle = Math.atan2(dy, dx);
          // Stronger force when closer
          const force = (250 - dist) / 250;
          const moveX = -Math.cos(angle) * force * 10; // Max 10px deflection
          const moveY = -Math.sin(angle) * force * 10;
          inner.style.transform = `translate(${moveX}px, ${moveY}px)`;
        } else {
          inner.style.transform = 'translate(0, 0)';
        }
      });
    });

    HERO.addEventListener('mouseleave', () => {
      const inners = container.querySelectorAll('.glass-bubble__inner');
      inners.forEach(inner => {
        inner.style.transform = 'translate(0, 0)';
      });
    });
  }

  function getRandomSize(isMobile, index) {
    if (isMobile) {
      return 15 + Math.random() * 45; // 15px to 60px on mobile
    }
    // Only 2 or 3 large bubbles (90px to 120px)
    if (index < 3) {
      return 90 + Math.random() * 30;
    }
    // 6 medium bubbles (40px to 80px)
    if (index < 9) {
      return 40 + Math.random() * 40;
    }
    // Small/tiny bubbles (15px to 35px)
    return 15 + Math.random() * 20;
  }

  return { init };
})();

/* ============================================================
   7. FOOTER YEAR AUTO-UPDATE
   ============================================================ */
const FooterYear = (() => {
  function init() {
    const el = document.getElementById('footer-year');
    if (el) el.textContent = new Date().getFullYear();
  }
  return { init };
})();

/* ============================================================
   8. BACK TO TOP
   ============================================================ */
const BackToTop = (() => {
  const btn = document.getElementById('back-to-top');
  const THRESHOLD = 300;

  function onScroll() {
    if (window.scrollY > THRESHOLD) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function init() {
    if (!btn) return;
    window.addEventListener('scroll', onScroll, { passive: true });
    btn.addEventListener('click', scrollToTop);
  }

  return { init };
})();

/* ============================================================
   9. TYPEWRITER EFFECT
   ============================================================ */
const TypewriterEffect = (() => {
  const el = document.getElementById('typewriter-text');
  const words = ["Frontend Developer", "Web Developer"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let delay = 100;

  function type() {
    if (!el) return;
    const currentWord = words[wordIndex];
    if (isDeleting) {
      charIndex--;
      delay = 50;
    } else {
      charIndex++;
      delay = 100;
    }

    el.textContent = currentWord.substring(0, charIndex);

    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      delay = 1500; // Pause at full word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 500; // Pause before typing next word
    }

    setTimeout(type, delay);
  }

  function init() {
    if (el && words.length > 0) {
      type();
    }
  }

  return { init };
})();

/* ============================================================
   BOOTSTRAP – Initialize all modules when DOM is ready
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  ThemeManager.init();
  NavbarManager.init();
  MobileMenu.init();
  AnimationManager.init();
  SmoothScroll.init();
  ContactForm.init();
  BubbleManager.init();
  FooterYear.init();
  BackToTop.init();
  TypewriterEffect.init();
});
