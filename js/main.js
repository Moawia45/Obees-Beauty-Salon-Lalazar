/**
 * OBEE’S BEAUTY SALON - LUXURY FRONTEND LOGIC
 * WhatsApp Phone: +92 315 0055330
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initServiceFilter();
  initBeforeAfterSlider();
  initFaqAccordion();
  initBookingModal();
  initScrollTop();
  initScrollAnimations();
});

// WhatsApp Configuration
const WHATSAPP_PHONE = '923150055330';

/**
 * Navbar scroll behavior & mobile drawer
 */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });
  }

  // Close nav on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        if (mobileToggle) {
          const icon = mobileToggle.querySelector('i');
          if (icon) {
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
          }
        }
      }
    });
  });
}

/**
 * Service Category Filter
 */
function initServiceFilter() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      serviceCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/**
 * Interactive Before & After Comparison Slider
 */
function initBeforeAfterSlider() {
  const container = document.querySelector('.comparison-container');
  const overlay = document.querySelector('.img-comp-overlay');
  const handle = document.querySelector('.comp-slider-handle');

  if (!container || !overlay || !handle) return;

  let clicked = 0;

  function slideMove(e) {
    if (clicked === 0) return;
    let pos = getCursorPos(e);
    if (pos < 0) pos = 0;
    if (pos > container.offsetWidth) pos = container.offsetWidth;
    slide(pos);
  }

  function getCursorPos(e) {
    const a = container.getBoundingClientRect();
    let x = (e.pageX || (e.touches && e.touches[0].pageX)) - a.left - window.pageXOffset;
    return x;
  }

  function slide(x) {
    overlay.style.width = x + "px";
    handle.style.left = overlay.offsetWidth + "px";
  }

  handle.addEventListener('mousedown', (e) => { e.preventDefault(); clicked = 1; });
  window.addEventListener('mouseup', () => { clicked = 0; });
  window.addEventListener('mousemove', slideMove);

  handle.addEventListener('touchstart', (e) => { clicked = 1; });
  window.addEventListener('touchend', () => { clicked = 0; });
  window.addEventListener('touchmove', slideMove);
}

/**
 * Accordion FAQ logic
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/**
 * Booking Modal & Pre-filled WhatsApp Booking
 */
function initBookingModal() {
  const backdrop = document.getElementById('bookingModal');
  const closeBtn = document.querySelector('.modal-close');
  const bookingForm = document.getElementById('bookingForm');
  const serviceSelect = document.getElementById('modalService');

  // Attach click listeners to all book triggers
  document.querySelectorAll('.btn-book, [data-book-service]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceName = btn.getAttribute('data-book-service') || 'General Appointment';
      openBookingModal(serviceName);
    });
  });

  if (closeBtn && backdrop) {
    closeBtn.addEventListener('click', closeBookingModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeBookingModal();
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('modalName').value.trim();
      const service = serviceSelect.value;
      const date = document.getElementById('modalDate').value;
      const time = document.getElementById('modalTime').value;
      const notes = document.getElementById('modalNotes').value.trim();

      sendWhatsAppBooking(name, service, date, time, notes);
      closeBookingModal();
    });
  }
}

function openBookingModal(serviceName) {
  const backdrop = document.getElementById('bookingModal');
  const serviceSelect = document.getElementById('modalService');

  if (serviceSelect && serviceName) {
    // Check if option exists, otherwise select closest or add option
    let exists = Array.from(serviceSelect.options).some(opt => opt.value === serviceName);
    if (!exists) {
      const newOption = document.createElement('option');
      newOption.value = serviceName;
      newOption.textContent = serviceName;
      serviceSelect.appendChild(newOption);
    }
    serviceSelect.value = serviceName;
  }

  // Pre-fill today's date if empty
  const dateInput = document.getElementById('modalDate');
  if (dateInput && !dateInput.value) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
  }

  if (backdrop) {
    backdrop.classList.add('active');
  }
}

function closeBookingModal() {
  const backdrop = document.getElementById('bookingModal');
  if (backdrop) {
    backdrop.classList.remove('active');
  }
}

/**
 * Format and trigger WhatsApp redirect
 */
function sendWhatsAppBooking(name, service, date, time, notes) {
  let message = `Hello Obee’s Beauty Salon,\n\nI would like to book an appointment.\n\n`;
  message += `👤 Name: ${name || 'Valued Client'}\n`;
  message += `✨ Service: ${service || 'General Service'}\n`;
  message += `📅 Preferred Date: ${date || 'As soon as possible'}\n`;
  message += `⏰ Preferred Time: ${time || 'Flexible'}\n`;
  if (notes) {
    message += `📝 Notes: ${notes}\n`;
  }
  message += `\nPlease confirm availability. Thank you!`;

  const encodedMsg = encodeURIComponent(message);
  const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMsg}`;
  window.open(waUrl, '_blank');
}

/**
 * Back to Top Float Button
 */
function initScrollTop() {
  const topBtn = document.querySelector('.float-top');
  if (!topBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      topBtn.style.display = 'flex';
    } else {
      topBtn.style.display = 'none';
    }
  });

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/**
 * Scroll reveal triggers
 */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.service-card, .package-card, .review-card, .team-card, .interior-item').forEach(el => {
    observer.observe(el);
  });
}
