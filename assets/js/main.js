/**
 * Grace Community Church — Main JavaScript
 * Handles mobile navigation toggle and minor UX enhancements.
 */

(function () {
  'use strict';

  /* ============================================================
     Mobile Navigation
     ============================================================ */
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  const navOverlay = document.querySelector('.nav-overlay');

  function openNav() {
    mainNav.classList.add('is-open');
    navOverlay.classList.add('is-visible');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    mainNav.classList.remove('is-open');
    navOverlay.classList.remove('is-visible');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (navToggle && mainNav && navOverlay) {
    navToggle.addEventListener('click', function () {
      const isOpen = mainNav.classList.contains('is-open');
      isOpen ? closeNav() : openNav();
    });

    navOverlay.addEventListener('click', closeNav);

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mainNav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });

    // Close when a nav link is clicked (single-page feel)
    mainNav.querySelectorAll('.main-nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (mainNav.classList.contains('is-open')) {
          closeNav();
        }
      });
    });
  }

  /* ============================================================
     Scroll-to-top button
     ============================================================ */
  const scrollTopBtn = document.querySelector('.scroll-top');

  if (scrollTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('is-visible');
      } else {
        scrollTopBtn.classList.remove('is-visible');
      }
    });

    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================================================
     Current year in footer
     ============================================================ */
  const yearSpan = document.querySelector('.current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ============================================================
     Intersection Observer — fade-in sections on scroll
     ============================================================ */
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  if ('IntersectionObserver' in window && animatedElements.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    animatedElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ============================================================
     Giving page — amount selector
     ============================================================ */
  const givingAmounts = document.querySelectorAll('.giving-amount');

  givingAmounts.forEach(function (btn) {
    btn.addEventListener('click', function () {
      givingAmounts.forEach(function (b) {
        b.classList.remove('is-selected');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-selected');
      btn.setAttribute('aria-pressed', 'true');
    });
  });

  /* ============================================================
     Contact form — basic client-side validation feedback
     ============================================================ */
  const contactForm = document.querySelector('.contact-form form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const fields = contactForm.querySelectorAll('[required]');
      let isValid = true;

      fields.forEach(function (field) {
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = 'var(--color-error)';
        } else {
          field.style.borderColor = '';
        }
      });

      // Email format check
      const emailField = contactForm.querySelector('input[type="email"]');
      if (emailField && emailField.value) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailField.value)) {
          isValid = false;
          emailField.style.borderColor = 'var(--color-error)';
        }
      }

      if (isValid) {
        // Show a static confirmation message (no backend)
        contactForm.innerHTML =
          '<div style="text-align:center;padding:2rem;">' +
          '<p style="font-size:1.2rem;color:var(--color-success);font-weight:600;">&#10003; Thank you for your message!</p>' +
          '<p style="color:var(--color-text-light);">This is a static demo &mdash; no data has been sent. In a live deployment this form would submit to a server.</p>' +
          '</div>';
      }
    });
  }

})();
