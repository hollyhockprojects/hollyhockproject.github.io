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
  const phoneScreen = document.getElementById('phoneScreen');
  const phoneCameraView = document.getElementById('phoneCameraView');
  const phoneLiveIframe = document.getElementById('phoneLiveIframe');
  const phoneTabs = document.querySelectorAll('.phone-tab-btn');
  const cameraCodeText = document.getElementById('cameraCodeText');
  const cameraPetImg = document.getElementById('cameraPetImg');
  const cameraPetTitle = document.getElementById('cameraPetTitle');
  const ribbonPetThumb = document.getElementById('ribbonPetThumb');
  const ribbonPetName = document.getElementById('ribbonPetName');
  const ribbonPetWave = document.getElementById('ribbonPetWave');
  const cameraArCard = document.getElementById('cameraArCard');

  const syncLiveIframeScale = () => {
    if (!phoneScreen || !phoneLiveIframe) return;
    const w = phoneScreen.clientWidth || 306;
    const scale = w / 390;
    phoneLiveIframe.style.transform = `scale(${scale})`;
    phoneLiveIframe.style.height = `${Math.ceil((phoneScreen.clientHeight || 665) / scale)}px`;
  };

  window.addEventListener('resize', syncLiveIframeScale);
  syncLiveIframeScale();

  const triggerLivePhoneScan = (code, name, wave, img) => {
    // 1. Ensure phone is showing real-app scanner screen
    if (phoneCameraView && phoneLiveIframe) {
      phoneLiveIframe.style.display = 'none';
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

    // 2. Update real-app HUD elements
    if (cameraCodeText) cameraCodeText.textContent = code;
    if (cameraPetImg) cameraPetImg.src = img;
    if (cameraPetTitle) cameraPetTitle.textContent = name;
    if (ribbonPetThumb) ribbonPetThumb.src = img;
    if (ribbonPetName) ribbonPetName.textContent = name;
    if (ribbonPetWave) ribbonPetWave.textContent = wave;

    // 3. Pop animation on AR card
    if (cameraArCard) {
      cameraArCard.classList.remove('pop');
      void cameraArCard.offsetWidth;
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
  // 3. Interactive Phone Tabs (Below phone mockup — real live app preview)
  // =========================================================================
  const showFakeScannerView = () => {
    if (phoneLiveIframe) phoneLiveIframe.style.display = 'none';
    if (phoneCameraView) phoneCameraView.style.display = 'flex';
    phoneTabs.forEach(t => {
      if (t.getAttribute('data-mode') === 'scanner') {
        t.classList.add('active');
      } else {
        t.classList.remove('active');
      }
    });
  };

  window.addEventListener('message', (event) => {
    if (event && event.data && event.data.type === 'minipets-preview-open-scanner') {
      showFakeScannerView();
    }
  });

  phoneTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      phoneTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const mode = tab.getAttribute('data-mode');
      if (mode === 'scanner') {
        showFakeScannerView();
      } else if (mode === 'iframe') {
        const targetUrl = tab.getAttribute('data-url');
        if (phoneCameraView) phoneCameraView.style.display = 'none';
        if (phoneLiveIframe && targetUrl) {
          syncLiveIframeScale();
          phoneLiveIframe.style.display = 'block';
          if (phoneLiveIframe.getAttribute('data-loaded-url') !== targetUrl) {
            phoneLiveIframe.style.opacity = '0';
            phoneLiveIframe.onload = () => {
              phoneLiveIframe.style.opacity = '1';
            };
            phoneLiveIframe.src = targetUrl;
            phoneLiveIframe.setAttribute('data-loaded-url', targetUrl);
          } else {
            phoneLiveIframe.style.opacity = '1';
          }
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
