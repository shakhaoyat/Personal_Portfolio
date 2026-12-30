// Smooth scrolling and mobile navigation
const navLinks = document.querySelectorAll('.nav-link');
const mobileMenuButton = document.getElementById('mobileMenuButton');
const mobileMenuPanel = document.getElementById('mobileMenuPanel');

if (mobileMenuButton && mobileMenuPanel) {
      mobileMenuButton.addEventListener('click', () => {
            const isHidden = mobileMenuPanel.classList.contains('hidden');
            mobileMenuPanel.classList.toggle('hidden');
            mobileMenuButton.setAttribute('aria-expanded', String(isHidden));

            const icon = mobileMenuButton.querySelector('i');
            if (icon) {
                  icon.classList.toggle('fa-bars');
                  icon.classList.toggle('fa-times');
            }
      });
}

navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (!targetId || !targetId.startsWith('#')) return;

            e.preventDefault();
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                  const offsetTop = targetSection.offsetTop - 79;
                  window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                  });
            }

            if (mobileMenuPanel && !mobileMenuPanel.classList.contains('hidden')) {
                  mobileMenuPanel.classList.add('hidden');
                  if (mobileMenuButton) {
                        mobileMenuButton.setAttribute('aria-expanded', 'false');
                        const icon = mobileMenuButton.querySelector('i');
                        if (icon) {
                              icon.classList.add('fa-bars');
                              icon.classList.remove('fa-times');
                        }
                  }
            }
      });
});

// Active navigation link indicator on scroll
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
      let current = '';
      const scrollPos = window.scrollY;

      sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollPos >= sectionTop - 220) {
                  current = section.getAttribute('id');
            }
      });

      navLinks.forEach(link => {
            link.classList.remove('is-active', 'text-ivory');
            link.classList.add('text-muted');
            if (link.getAttribute('href') === `#${current}`) {
                  link.classList.remove('text-muted');
                  link.classList.add('is-active', 'text-ivory');
            }
      });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
document.addEventListener('DOMContentLoaded', updateActiveNav);

// Contact form handling
const contactForm = document.getElementById('contactForm');

if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = {
                  name: document.getElementById('name').value.trim(),
                  email: document.getElementById('email').value.trim(),
                  subject: document.getElementById('subject').value.trim(),
                  message: document.getElementById('message').value.trim()
            };

            if (!formData.name || !formData.email || !formData.subject || !formData.message) {
                  showNotification('All fields are required.', 'error');
                  return;
            }

            if (!isValidEmail(formData.email)) {
                  showNotification('Please enter a valid email address.', 'error');
                  return;
            }

            showNotification('Message received. Thank you for reaching out.', 'success');
            console.log('Form submitted:', formData);
            contactForm.reset();
      });
}

function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Luxury editorial notification toast
function showNotification(message, type) {
      const existingNotifications = document.querySelectorAll('.notification');
      existingNotifications.forEach(notification => notification.remove());

      const notification = document.createElement('div');
      notification.className = 'notification fixed top-24 right-6 bg-[#151515] text-[#F5F5F5] px-6 py-4 border z-50 flex items-center gap-4 max-w-md transform translate-x-[120%] transition-transform duration-500 shadow-2xl';
      notification.style.borderColor = type === 'success' ? '#C6A875' : '#7f1d1d';

      const iconClass = type === 'success' ? 'fa-check text-[#C6A875]' : 'fa-exclamation-circle text-red-400';

      notification.innerHTML = `
            <i class="fas ${iconClass} text-sm"></i>
            <div class="flex-grow">
                  <p class="text-xs uppercase tracking-[0.16em] font-mono text-[#999999] mb-0.5">${type === 'success' ? 'Confirmation' : 'Attention'}</p>
                  <p class="text-sm font-normal">${message}</p>
            </div>
            <button type="button" class="close-notification text-[#999999] hover:text-[#F5F5F5] transition-colors" aria-label="Dismiss notification">
                  <i class="fas fa-times text-xs"></i>
            </button>
      `;

      document.body.appendChild(notification);

      requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                  notification.classList.remove('translate-x-[120%]');
                  notification.classList.add('translate-x-0');
            });
      });

      const closeBtn = notification.querySelector('.close-notification');
      closeBtn.addEventListener('click', () => closeNotification(notification));

      setTimeout(() => closeNotification(notification), 5000);
}

function closeNotification(notification) {
      if (notification && notification.parentNode) {
            notification.classList.remove('translate-x-0');
            notification.classList.add('translate-x-[120%]');
            setTimeout(() => notification.remove(), 400);
      }
}

// Scroll-triggered editorial reveal
document.addEventListener('DOMContentLoaded', () => {
      const revealItems = document.querySelectorAll('.reveal-item');

      if (!('IntersectionObserver' in window)) {
            revealItems.forEach(item => item.classList.add('is-visible'));
            return;
      }

      const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                  if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                  }
            });
      }, {
            threshold: 0.08,
            rootMargin: '0px 0px -40px 0px'
      });

      revealItems.forEach(item => observer.observe(item));
});

// Subtle parallax on hero portrait
const heroPortrait = document.getElementById('heroPortraitParallax');
if (heroPortrait && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      let ticking = false;
      window.addEventListener('scroll', () => {
            if (!ticking) {
                  window.requestAnimationFrame(() => {
                        const scrolled = window.scrollY;
                        if (scrolled < window.innerHeight) {
                              heroPortrait.style.transform = `translate3d(0, ${scrolled * 0.06}px, 0)`;
                        }
                        ticking = false;
                  });
                  ticking = true;
            }
      }, { passive: true });
}

// Minimal scroll-to-top button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.type = 'button';
scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
scrollTopBtn.className = 'fixed bottom-8 right-8 w-11 h-11 bg-[#151515] border border-[#292929] text-[#F5F5F5] hover:border-[#C6A875] hover:text-[#C6A875] flex items-center justify-center transition-all duration-300 z-40 opacity-0 pointer-events-none';
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up text-xs"></i>';
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
            scrollTopBtn.classList.remove('opacity-0', 'pointer-events-none');
            scrollTopBtn.classList.add('opacity-100');
      } else {
            scrollTopBtn.classList.add('opacity-0', 'pointer-events-none');
            scrollTopBtn.classList.remove('opacity-100');
      }
}, { passive: true });

scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Certificate inspection modal
document.addEventListener('DOMContentLoaded', () => {
      const certificateCards = document.querySelectorAll('#certificates .cert-card');

      certificateCards.forEach(card => {
            card.addEventListener('click', () => {
                  const img = card.querySelector('img');
                  const titleEl = card.querySelector('h3');
                  const issuerEl = card.querySelector('p');
                  if (!img || !titleEl) return;

                  const title = titleEl.textContent.trim();
                  const issuer = issuerEl ? issuerEl.textContent.trim() : '';

                  const modal = document.createElement('div');
                  modal.className = 'fixed inset-0 bg-[#080808]/95 backdrop-blur-md flex items-center justify-center z-50 opacity-0 transition-opacity duration-300 p-4 sm:p-8';
                  modal.innerHTML = `
                        <div class="relative bg-[#101010] border border-[#292929] p-6 sm:p-8 max-w-4xl w-full max-h-[90vh] overflow-auto">
                              <div class="flex items-start justify-between gap-4 pb-4 mb-6 border-b border-[#292929]">
                                    <div>
                                          <p class="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C6A875] mb-1">${issuer}</p>
                                          <h3 class="text-lg sm:text-xl font-serif font-medium text-[#F5F5F5]">${title}</h3>
                                    </div>
                                    <button type="button" aria-label="Close modal" class="w-9 h-9 border border-[#292929] bg-[#151515] text-[#999999] hover:text-[#F5F5F5] hover:border-[#C6A875] flex items-center justify-center transition-colors flex-shrink-0">
                                          <i class="fas fa-times text-xs"></i>
                                    </button>
                              </div>
                              <img src="${img.src}" alt="${title}" class="w-full h-auto border border-[#292929]">
                        </div>
                  `;

                  document.body.appendChild(modal);

                  requestAnimationFrame(() => {
                        modal.classList.remove('opacity-0');
                  });

                  const closeModal = () => {
                        modal.classList.add('opacity-0');
                        setTimeout(() => modal.remove(), 300);
                        document.removeEventListener('keydown', handleEscape);
                  };

                  const handleEscape = (e) => {
                        if (e.key === 'Escape') closeModal();
                  };

                  modal.querySelector('button').addEventListener('click', closeModal);
                  modal.addEventListener('click', (e) => {
                        if (e.target === modal) closeModal();
                  });
                  document.addEventListener('keydown', handleEscape);
            });
      });
});
