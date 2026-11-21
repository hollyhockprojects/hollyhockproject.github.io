// MiniPets Finder - Interactive Website Engine

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. Mobile Navigation
  // =========================================================================
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navOverlay = document.querySelector('.nav-overlay');

  if (navToggle && navMenu) {
    const toggleMenu = () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      if (navOverlay) navOverlay.classList.toggle('active');
      document.body.style.overflow = isExpanded ? '' : 'hidden';
    };

    const closeMenu = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      if (navOverlay) navOverlay.classList.remove('active');
      document.body.style.overflow = '';
    };

    navToggle.addEventListener('click', toggleMenu);
    if (navOverlay) navOverlay.addEventListener('click', closeMenu);

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  // Header scroll appearance
  const header = document.querySelector('.site-header');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // =========================================================================
  // 2. Interactive Live Scanner Simulator (Linked Directly to Phone Screen)
  // =========================================================================
  const sampleCodeBtns = document.querySelectorAll('.sample-code-btn');
  const phoneCameraView = document.getElementById('phoneCameraView');
  const phoneMockupImg = document.getElementById('phoneMockupImg');
  const phoneTabs = document.querySelectorAll('.phone-tab-btn');
  const cameraCodeText = document.getElementById('cameraCodeText');
  const cameraPetImg = document.getElementById('cameraPetImg');
  const cameraPetTitle = document.getElementById('cameraPetTitle');
  const ribbonPetThumb = document.getElementById('ribbonPetThumb');
  const ribbonPetName = document.getElementById('ribbonPetName');
  const ribbonPetWave = document.getElementById('ribbonPetWave');
  const cameraArCard = document.getElementById('cameraArCard');
  const laserBeam = document.getElementById('laserBeam');

  const triggerLivePhoneScan = (code, name, wave, img) => {
    // 1. Ensure phone is showing camera scanner screen
    if (phoneCameraView && phoneMockupImg) {
      phoneMockupImg.style.display = 'none';
      phoneCameraView.style.display = 'flex';
    }

    // Set "Live Scanner" tab active on phone tabs
    phoneTabs.forEach(t => {
      if (t.getAttribute('data-mode') === 'scanner') {
        t.classList.add('active');
      } else {
        t.classList.remove('active');
      }
    });

    // 2. Laser animation
    if (laserBeam) {
      laserBeam.classList.remove('scanning');
      void laserBeam.offsetWidth; // trigger reflow
      laserBeam.classList.add('scanning');
      setTimeout(() => {
        laserBeam.classList.remove('scanning');
      }, 900);
    }

    // 3. Update HUD elements
    if (cameraCodeText) cameraCodeText.textContent = code;
    if (cameraPetImg) cameraPetImg.src = img;
    if (cameraPetTitle) cameraPetTitle.textContent = name;
    if (ribbonPetThumb) ribbonPetThumb.src = img;
    if (ribbonPetName) ribbonPetName.textContent = name;
    if (ribbonPetWave) ribbonPetWave.textContent = wave;

    // 4. Pop animation on AR card
    if (cameraArCard) {
      cameraArCard.classList.remove('pop');
      void cameraArCard.offsetWidth; // trigger reflow
      cameraArCard.classList.add('pop');
    }
  };

  sampleCodeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sampleCodeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const code = btn.getAttribute('data-code');
      const name = btn.getAttribute('data-name');
      const wave = btn.getAttribute('data-wave');
      const img = btn.getAttribute('data-img');

      triggerLivePhoneScan(code, name, wave, img);
    });
  });

  // =========================================================================
  // 3. Interactive Phone Tabs (Below phone mockup)
  // =========================================================================
  phoneTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      phoneTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const mode = tab.getAttribute('data-mode');
      if (mode === 'scanner') {
        if (phoneMockupImg) phoneMockupImg.style.display = 'none';
        if (phoneCameraView) phoneCameraView.style.display = 'flex';
      } else {
        const targetSrc = tab.getAttribute('data-src');
        if (phoneCameraView) phoneCameraView.style.display = 'none';
        if (phoneMockupImg && targetSrc) {
          phoneMockupImg.style.display = 'block';
          phoneMockupImg.style.opacity = '0';
          setTimeout(() => {
            phoneMockupImg.src = targetSrc;
            phoneMockupImg.style.opacity = '1';
          }, 100);
        }
      }
    });
  });

  // =========================================================================
  // 4. Figures Filter Bar (Pure catalog browsing)
  // =========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const figureCards = document.querySelectorAll('.figure-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterCategory = btn.getAttribute('data-filter');

      figureCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterCategory === 'all' || (cardCategory && cardCategory.includes(filterCategory))) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // =========================================================================
  // 5. Toast Notifications (Helper)
  // =========================================================================
  const toast = document.getElementById('wishlistToast');
  const toastText = document.getElementById('toastText');

  window.showToast = (msg) => {
    if (!toast) return;
    if (toastText) toastText.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  };

  // =========================================================================
  // 6. FAQ Accordion
  // =========================================================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        // Close others
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherBtn = otherItem.querySelector('.faq-question');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });
        // Toggle current
        item.classList.toggle('active', !isOpen);
        questionBtn.setAttribute('aria-expanded', !isOpen);
      });
    }
  });

  // =========================================================================
  // 7. Contact Form Handling
  // =========================================================================
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      formStatus.textContent = 'Sending message...';
      formStatus.className = 'form-status info';

      setTimeout(() => {
        formStatus.textContent = '✨ Thank you! Your message has been sent successfully.';
        formStatus.className = 'form-status success';
        contactForm.reset();
        if (submitBtn) submitBtn.disabled = false;

        setTimeout(() => {
          formStatus.className = 'form-status hidden';
        }, 5000);
      }, 700);
    });
  }
});
