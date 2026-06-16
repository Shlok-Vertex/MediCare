/* ---------- script.js ---------- */
// Modern Clinic Website - Complete JavaScript

document.addEventListener('DOMContentLoaded', function() {

  // ===== LOADING SCREEN =====
  const loader = document.getElementById('loader');
  window.addEventListener('load', function() {
    setTimeout(function() {
      loader.classList.add('hide');
    }, 800);
  });

  // ===== NAVIGATION =====
  const nav = document.querySelector('nav');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Sticky nav shadow on scroll
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // Mobile hamburger menu
  hamburger.addEventListener('click', function() {
    navLinks.classList.toggle('open');
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('open')) {
      icon.className = 'fas fa-times';
    } else {
      icon.className = 'fas fa-bars';
    }
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
      navLinks.classList.remove('open');
      const icon = hamburger.querySelector('i');
      icon.className = 'fas fa-bars';
    });
  });

  // ===== THEME TOGGLE =====
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle.querySelector('i');

  // Check saved theme
  const savedTheme = localStorage.getItem('clinic-theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    themeIcon.className = 'fas fa-sun';
  }

  themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark');
    if (document.body.classList.contains('dark')) {
      themeIcon.className = 'fas fa-sun';
      localStorage.setItem('clinic-theme', 'dark');
    } else {
      themeIcon.className = 'fas fa-moon';
      localStorage.setItem('clinic-theme', 'light');
    }
  });

  // ===== SCROLL TO TOP =====
  const scrollBtn = document.getElementById('scrollTop');

  window.addEventListener('scroll', function() {
    if (window.scrollY > 400) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  });

  scrollBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // ===== SCROLL REVEAL ANIMATIONS =====
  const revealElements = document.querySelectorAll('.card, .about-card, .service-card, .doctor-card, .facility-item, .stat-item, .testimonial-card');

  const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -30px 0px'
  });

  // Add reveal class and observe
  revealElements.forEach(function(el, index) {
    el.classList.add('reveal');
    // Stagger delay
    el.style.transitionDelay = (index % 4) * 0.08 + 's';
    revealObserver.observe(el);
  });

  // ===== TESTIMONIAL SLIDER =====
  const sliderTrack = document.getElementById('sliderTrack');
  const sliderDots = document.getElementById('sliderDots');
  const testimonials = document.querySelectorAll('.testimonial-card');
  let currentSlide = 0;
  let slideInterval;
  const totalSlides = testimonials.length;

  // Create dots
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', function() {
      goToSlide(i);
      resetInterval();
    });
    sliderDots.appendChild(dot);
  }

  function goToSlide(index) {
    currentSlide = index;
    sliderTrack.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
    // Update dots
    document.querySelectorAll('.slider-dots span').forEach(function(dot, i) {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % totalSlides);
  }

  function resetInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 4000);
  }

  // Start auto-sliding
  slideInterval = setInterval(nextSlide, 4000);

  // Pause on hover
  const sliderContainer = document.querySelector('.slider-container');
  sliderContainer.addEventListener('mouseenter', function() {
    clearInterval(slideInterval);
  });
  sliderContainer.addEventListener('mouseleave', function() {
    slideInterval = setInterval(nextSlide, 4000);
  });

  // ===== FAQ ACCORDION =====
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function(item) {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', function() {
      // Close other items
      faqItems.forEach(function(other) {
        if (other !== item && other.classList.contains('active')) {
          other.classList.remove('active');
        }
      });
      item.classList.toggle('active');
    });
  });

  // ===== ANIMATED COUNTERS =====
  const counters = document.querySelectorAll('[id^="stat"]');

  const counterObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        let current = 0;
        const duration = 2000;
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = target / steps;

        const counterInterval = setInterval(function() {
          current += increment;
          if (current >= target) {
            el.textContent = target;
            clearInterval(counterInterval);
          } else {
            el.textContent = Math.floor(current);
          }
        }, stepTime);

        counterObserver.unobserve(el);
      }
    });
  }, {
    threshold: 0.5
  });

  counters.forEach(function(counter) {
    counterObserver.observe(counter);
  });

  // ===== APPOINTMENT FORM =====
  const appointmentForm = document.getElementById('appointmentForm');

  appointmentForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('fullName').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const email = document.getElementById('email').value.trim();
    const age = document.getElementById('age').value.trim();
    const gender = document.getElementById('gender').value;
    const doctor = document.getElementById('doctor').value;
    const date = document.getElementById('appDate').value;
    const time = document.getElementById('appTime').value;
    const message = document.getElementById('message').value.trim();

    // Validation
    if (!name || !mobile || !email || !date || !time) {
      showPopup('Please fill in all required fields.', 'error');
      return;
    }

    if (mobile.length < 10) {
      showPopup('Please enter a valid mobile number.', 'error');
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      showPopup('Please enter a valid email address.', 'error');
      return;
    }

    // Save to LocalStorage
    const appointment = {
      id: Date.now(),
      name: name,
      mobile: mobile,
      email: email,
      age: age || 'N/A',
      gender: gender || 'N/A',
      doctor: doctor || 'Not specified',
      date: date,
      time: time,
      message: message || 'N/A',
      bookedAt: new Date().toISOString()
    };

    let appointments = JSON.parse(localStorage.getItem('clinic-appointments') || '[]');
    appointments.push(appointment);
    localStorage.setItem('clinic-appointments', JSON.stringify(appointments));

    showPopup('✅ Appointment booked successfully! We will contact you shortly.', 'success');
    appointmentForm.reset();
  });

  // ===== CONTACT FORM =====
  const contactForm = document.getElementById('contactForm');

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const subject = document.getElementById('cSubject').value.trim();
    const message = document.getElementById('cMessage').value.trim();

    if (!name || !email || !message) {
      showPopup('Please fill in name, email, and message.', 'error');
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      showPopup('Please enter a valid email address.', 'error');
      return;
    }

    // Save to LocalStorage (optional)
    const contact = {
      id: Date.now(),
      name: name,
      email: email,
      subject: subject || 'N/A',
      message: message,
      sentAt: new Date().toISOString()
    };

    let contacts = JSON.parse(localStorage.getItem('clinic-contacts') || '[]');
    contacts.push(contact);
    localStorage.setItem('clinic-contacts', JSON.stringify(contacts));

    showPopup('✅ Message sent successfully! We will get back to you soon.', 'success');
    contactForm.reset();
  });

  // ===== CUSTOM POPUP / TOAST =====
  function showPopup(message, type) {
    // Remove existing popup if any
    const existing = document.querySelector('.custom-popup');
    if (existing) existing.remove();

    const popup = document.createElement('div');
    popup.className = 'custom-popup ' + type;
    popup.innerHTML = `
      <div class="popup-content">
        <span class="popup-icon">${type === 'success' ? '✅' : '⚠️'}</span>
        <p>${message}</p>
        <button class="popup-close">&times;</button>
      </div>
    `;

    // Styles for popup
    popup.style.cssText = `
      position: fixed;
      top: 100px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 99999;
      max-width: 500px;
      width: 90%;
      background: var(--white, #ffffff);
      border-radius: 16px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.2);
      padding: 1.2rem 1.5rem;
      animation: slideDown 0.4s ease;
      border-left: 5px solid ${type === 'success' ? '#4cb5ae' : '#e74c3c'};
    `;

    // Add dark mode support
    if (document.body.classList.contains('dark')) {
      popup.style.background = '#1d313a';
      popup.style.color = '#e2f0ed';
    }

    document.body.appendChild(popup);

    // Close button
    const closeBtn = popup.querySelector('.popup-close');
    closeBtn.addEventListener('click', function() {
      popup.remove();
    });

    // Auto close after 5 seconds
    setTimeout(function() {
      if (popup.parentNode) popup.remove();
    }, 5000);

    // Click outside to close
    popup.addEventListener('click', function(e) {
      if (e.target === popup) popup.remove();
    });

    // Add animation keyframes if not present
    if (!document.getElementById('popup-styles')) {
      const style = document.createElement('style');
      style.id = 'popup-styles';
      style.textContent = `
        @keyframes slideDown {
          from { opacity: 0; transform: translateX(-50%) translateY(-30px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        .custom-popup .popup-content {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .custom-popup .popup-icon {
          font-size: 1.8rem;
          flex-shrink: 0;
        }
        .custom-popup .popup-content p {
          flex: 1;
          margin: 0;
          font-size: 0.95rem;
        }
        .custom-popup .popup-close {
          background: none;
          border: none;
          font-size: 1.6rem;
          cursor: pointer;
          color: #999;
          transition: color 0.3s;
          padding: 0 4px;
        }
        .custom-popup .popup-close:hover {
          color: #333;
        }
        body.dark .custom-popup .popup-close {
          color: #888;
        }
        body.dark .custom-popup .popup-close:hover {
          color: #ddd;
        }
      `;
      document.head.appendChild(style);
    }
  }

  // ===== SMOOTH ANCHOR SCROLLING =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({
          top: top,
          behavior: 'smooth'
        });
      }
    });
  });

  // ===== KEYBOARD ACCESSIBILITY =====
  document.addEventListener('keydown', function(e) {
    // ESC key to close mobile menu
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      const icon = hamburger.querySelector('i');
      icon.className = 'fas fa-bars';
    }
  });

  console.log('🏥 MediCare Clinic website loaded successfully!');
  console.log('📋 Appointments saved in localStorage: clinic-appointments');
  console.log('📬 Contacts saved in localStorage: clinic-contacts');

});