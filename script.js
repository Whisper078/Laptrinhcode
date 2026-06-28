// Smooth scroll function
    function smoothScrollTo(target) {
      const element = document.querySelector(target);
      if (element) {
        const offset = 80; // account for fixed navbar
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
      // Close mobile menu if open
      const mobileMenu = document.getElementById('mobile-menu');
      if (mobileMenu) mobileMenu.style.display = 'none';
    }

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    const logoText = document.getElementById('logo-text');
    const logoSub = document.getElementById('logo-sub');

    function handleNavbarScroll() {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
        if (logoText) logoText.style.color = '#1a1a2e';
        if (logoSub) logoSub.style.color = '#888';
      } else {
        navbar.classList.remove('scrolled');
        if (logoText) logoText.style.color = 'white';
        if (logoSub) logoSub.style.color = 'rgba(255,255,255,0.7)';
      }
    }

    window.addEventListener('scroll', handleNavbarScroll);
    // Initial check
    handleNavbarScroll();

    // Mobile menu toggle
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    hamburger.addEventListener('click', () => {
      if (mobileMenu.style.display === 'block') {
        mobileMenu.style.display = 'none';
      } else {
        mobileMenu.style.display = 'block';
      }
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.style.display = 'none';
      }
    });

    // Active product card toggle
    const productCards = document.querySelectorAll('.products-section .product-card');
    productCards.forEach(card => {
      card.addEventListener('click', () => {
        // Remove active from all product cards only
        productCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
      });
    });

    // Intersection Observer for scroll animations
    const animatedSections = document.querySelectorAll('.anim-section');
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          // Optional: unobserve after animation
          // sectionObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animatedSections.forEach(section => {
      sectionObserver.observe(section);
    });

    // Contact form handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simple success feedback
        const originalContent = contactForm.innerHTML;
        contactForm.innerHTML = `
          <div style="text-align: center; padding: 20px 0;">
            <div style="font-size: 48px; margin-bottom: 16px;">✅</div>
            <h3 style="color: #1a3a5c; margin-bottom: 12px;">Cảm ơn bạn!</h3>
            <p style="color: #666; font-size: 15px;">Yêu cầu của bạn đã được gửi thành công.<br>Chúng tôi sẽ liên hệ trong vòng 24 giờ.</p>
            <button onclick="location.reload()" class="btn-primary" style="margin-top: 20px;">Gửi yêu cầu khác</button>
          </div>
        `;
      });
    }

    // Add scroll animation keyframes dynamically
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes scrollDot {
        0%, 100% { top: 6px; opacity: 1; }
        50% { top: 18px; opacity: 0.3; }
      }
      @keyframes pulse {
        0%, 100% { box-shadow: 0 4px 20px rgba(212,168,83,0.5); }
        50% { box-shadow: 0 4px 32px rgba(212,168,83,0.8); }
      }
    `;
    document.head.appendChild(style);

    // Make sure all nav links with hash work
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          smoothScrollTo(href);
        }
      });
    });

    console.log('%c[SEAALUK-I] Landing page loaded successfully (Vanilla HTML/CSS/JS version)', 'color:#888');