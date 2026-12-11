document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger-menu');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const routeTriggers = Array.from(document.querySelectorAll('[data-route]'));
  const pages = Array.from(document.querySelectorAll('.page-section'));
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailLabel = document.getElementById('copy-email-label');
  const yearEl = document.getElementById('current-year');

  const validRoutes = new Set(pages.map((section) => section.id));

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const closeMobileMenu = () => {
    if (!hamburger || !primaryNav) return;
    hamburger.classList.remove('active');
    primaryNav.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  };

  if (hamburger && primaryNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('active');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMobileMenu();
      }
    });
  }

  const showPage = (routeId, { pushHash = true } = {}) => {
    const targetId = validRoutes.has(routeId) ? routeId : 'home';

    pages.forEach((section) => {
      section.classList.toggle('active', section.id === targetId);
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.route === targetId);
    });

    if (pushHash && window.location.hash !== `#${targetId}`) {
      history.pushState(null, '', `#${targetId}`);
    }

    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  routeTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      const routeId = trigger.dataset.route;
      if (!routeId || !validRoutes.has(routeId)) return;
      event.preventDefault();
      showPage(routeId, { pushHash: true });
    });
  });

  window.addEventListener('hashchange', () => {
    const hashRoute = window.location.hash.replace(/^#/, '');
    showPage(hashRoute || 'home', { pushHash: false });
  });

  // Initialize active view from URL hash
  const initialRoute = window.location.hash.replace(/^#/, '');
  showPage(validRoutes.has(initialRoute) ? initialRoute : 'home', { pushHash: false });

  // Sticky Header Shadow on Scroll
  const updateNavbarState = () => {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 10);
  };
  updateNavbarState();
  window.addEventListener('scroll', updateNavbarState, { passive: true });

  // Project Category Filters
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const selected = tab.dataset.filter || 'all';

      filterTabs.forEach((btn) => {
        const isActive = btn === tab;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(/\s+/);
        const shouldShow = selected === 'all' || categories.includes(selected);
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  // One-Click Copy Email
  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'aswindeepakp@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyEmailLabel.textContent = 'Copied!';
        setTimeout(() => {
          copyEmailLabel.textContent = 'Copy Email';
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
});
