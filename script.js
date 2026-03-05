/**
 * ═══════════════════════════════════════════════════════════════════════
 *  PORTFOLIO SCRIPT
 *  Dynamic interactions and user-friendly enhancements
 * ═══════════════════════════════════════════════════════════════════════
 */

'use strict';

(function () {
  /**
   * Utility: Show toast notification
   */
  function showToast(message, duration = 3000) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  }

  /**
   * Navigation: Handle scroll effect
   */
  function initNavScrollEffect() {
    const nav = document.getElementById('site-nav');
    if (!nav) return;

    const scrollHandler = () => {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    };

    window.addEventListener('scroll', scrollHandler, { passive: true });
  }

  /**
   * Navigation: Mobile hamburger menu
   */
  function initMobileMenu() {
    const burger = document.getElementById('burger');
    const panel = document.getElementById('nav-panel');

    if (!burger || !panel) return;

    let menuOpen = false;

    function toggleMenu(open) {
      menuOpen = open;
      burger.classList.toggle('open', open);
      panel.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }

    // Toggle on burger click
    burger.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu(!menuOpen);
    });

    // Close on link click
    panel.querySelectorAll('.pl').forEach((link) => {
      link.addEventListener('click', () => {
        toggleMenu(false);
      });
    });

    // Close on escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuOpen) {
        toggleMenu(false);
      }
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (menuOpen && !panel.contains(e.target) && !burger.contains(e.target)) {
        toggleMenu(false);
      }
    });
  }

  /**
   * Navigation: Active section highlighting
   */
  function initNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (sections.length === 0 || navLinks.length === 0) return;

    function updateActiveLink() {
      const scrollY = window.scrollY;
      let currentSection = '';

      sections.forEach((section) => {
        if (scrollY >= section.offsetTop - 100) {
          currentSection = section.id;
        }
      });

      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${currentSection}`;
        link.classList.toggle('active', isActive);
        link.setAttribute('aria-current', isActive ? 'page' : 'false');
      });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink(); // Initial call
  }

  /**
   * Scroll Reveal: Animate elements as they come into view
   */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.rv');
    if (elements.length === 0 || !('IntersectionObserver' in window)) {
      // Fallback: show all immediately
      elements.forEach((el) => el.classList.add('on'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('on');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -50px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /**
   * Contact Form: Validation and submission
   */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const inputs = form.querySelectorAll('.fi, .fta, .fsel');
    const submitBtn = form.querySelector('[type="submit"]');

    // Real-time validation
    inputs.forEach((input) => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('error')) {
          validateField(input);
        }
      });
    });

    // Form submission
    form.addEventListener('submit', handleFormSubmit);

    function validateField(field) {
      let isValid = true;
      const errorMsg = field.parentElement.querySelector('.form-error');

      if (field.type === 'email') {
        isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
        if (!isValid && errorMsg) {
          errorMsg.textContent = 'Please enter a valid email address';
        }
      } else if (field.required) {
        isValid = field.value.trim().length > 0;
        if (!isValid && errorMsg) {
          errorMsg.textContent = 'This field is required';
        }
      }

      field.classList.toggle('error', !isValid);
      if (errorMsg) {
        errorMsg.classList.toggle('show', !isValid);
      }

      return isValid;
    }

    function validateForm() {
      let isFormValid = true;
      inputs.forEach((input) => {
        if (!validateField(input)) {
          isFormValid = false;
        }
      });
      return isFormValid;
    }

    function handleFormSubmit(e) {
      e.preventDefault();

      if (!validateForm()) {
        showToast('Please fill in all required fields correctly');
        return;
      }

      const fname = document.getElementById('f-fname').value.trim();
      const lname = document.getElementById('f-lname').value.trim();
      const email = document.getElementById('f-email').value.trim();
      const enquiryType = document.getElementById('f-type').value;
      const message = document.getElementById('f-msg').value.trim();

      // Simulate form submission
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      // Create success message element if it doesn't exist
      let successMsg = form.querySelector('.form-success');
      if (!successMsg) {
        successMsg = document.createElement('div');
        successMsg.className = 'form-success';
        form.insertBefore(successMsg, form.firstChild);
      }

      // Simulate network delay
      setTimeout(() => {
        successMsg.textContent = `Thank you, ${fname}! I've received your message and will get back to you soon.`;
        successMsg.classList.add('show');

        showToast('Message sent successfully! ✓');

        // Reset form
        setTimeout(() => {
          form.reset();
          successMsg.classList.remove('show');
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message →';
          inputs.forEach((input) => input.classList.remove('error'));
        }, 3500);
      }, 1200);
    }
  }

  /**
   * Copy to Clipboard: For contact information
   */
  function initCopyToClipboard() {
    const contactValues = document.querySelectorAll('.ct-val a');

    contactValues.forEach((link) => {
      const icon = link.parentElement.previousElementSibling;
      if (icon && icon.classList.contains('ct-ico')) {
        icon.style.cursor = 'pointer';
        icon.addEventListener('click', (e) => {
          e.preventDefault();
          const text = link.textContent;
          navigator.clipboard.writeText(text).then(() => {
            showToast(`Copied: ${text}`);
          });
        });
      }
    });
  }

  /**
   * Back to Top Button
   */
  function initBackToTop() {
    let backToTopBtn = document.getElementById('back-to-top');

    if (!backToTopBtn) {
      backToTopBtn = document.createElement('button');
      backToTopBtn.id = 'back-to-top';
      backToTopBtn.setAttribute('aria-label', 'Back to top');
      backToTopBtn.innerHTML = '↑';
      document.body.appendChild(backToTopBtn);
    }

    const scrollHandler = () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    };

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });

    window.addEventListener('scroll', scrollHandler, { passive: true });
  }

  /**
   * Smooth Scroll Enhancement
   */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          // Add a small delay for better UX
          requestAnimationFrame(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        }
      });
    });
  }

  /**
   * Keyboard Navigation Enhancement
   */
  function initKeyboardNavigation() {
    // Escape key closes mobile menu (already handled)
    // Tab key for better accessibility (already handled by browser)

    // Optional: Add focus visible styles dynamically
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
      }
    });

    document.addEventListener('mousedown', () => {
      document.body.classList.remove('keyboard-nav');
    });
  }

  /**
   * Performance: Lazy load images if needed
   */
  function initLazyLoad() {
    if ('IntersectionObserver' in window) {
      const images = document.querySelectorAll('img[data-src]');
      if (images.length === 0) return;

      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
          }
        });
      });

      images.forEach((img) => imageObserver.observe(img));
    }
  }

  /**
   * Accessibility: Announce dynamic content updates
   */
  function initAriaLiveRegion() {
    let liveRegion = document.querySelector('[aria-live="polite"]');
    if (!liveRegion) {
      liveRegion = document.createElement('div');
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.className = 'sr-only';
      liveRegion.style.position = 'absolute';
      liveRegion.style.left = '-10000px';
      document.body.appendChild(liveRegion);
    }

    window.announceToScreenReader = (message) => {
      liveRegion.textContent = message;
    };
  }

  /**
   * Enhanced Analytics: Track user interactions
   */
  function initAnalytics() {
    // Track link clicks
    document.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        const target = link.getAttribute('href') || link.textContent;
        console.log('User clicked:', target);
      });
    });

    // Track form interactions
    document.querySelectorAll('input, textarea, select').forEach((input) => {
      input.addEventListener('focus', () => {
        console.log('User focused on:', input.name || input.id);
      });
    });
  }

  /**
   * Initialize All Features
   */
  function init() {
    // DOM readiness check
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initAll);
    } else {
      initAll();
    }

    function initAll() {
      initNavScrollEffect();
      initMobileMenu();
      initNavHighlight();
      initScrollReveal();
      initContactForm();
      initCopyToClipboard();
      initBackToTop();
      initSmoothScroll();
      initKeyboardNavigation();
      initLazyLoad();
      initAriaLiveRegion();
      initAnalytics();

      console.log('✓ Portfolio script initialized');
    }
  }

  // Start initialization
  init();
})();
