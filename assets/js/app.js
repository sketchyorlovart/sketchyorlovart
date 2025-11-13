/* Global interactions for SketchyOrlov */

// Top Banner Close
const initBanner = () => {
  const closeBtn = document.getElementById('close-banner');
  const banner = document.querySelector('.top-banner');
  const navbar = document.querySelector('.so-nav');
  
  if (!closeBtn || !banner || !navbar) return;

  // Always show banner on page load (reset state)
  banner.style.display = 'flex';
  navbar.style.top = '40px';
  document.documentElement.style.scrollPaddingTop = '120px';

  closeBtn.addEventListener('click', () => {
    banner.style.display = 'none';
    navbar.style.top = '0';
    document.documentElement.style.scrollPaddingTop = '80px';
  });
};

// Theme Toggle with localStorage and browser preference
const initTheme = () => {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  // Check for saved theme preference or default to browser preference
  const getTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    // Check browser preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  };

  // Apply theme
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  };

  // Initialize theme on page load
  const currentTheme = getTheme();
  applyTheme(currentTheme);

  // Toggle theme on button click
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
  });

  // Listen for browser theme changes
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      // Only apply if user hasn't manually set a preference
      if (!localStorage.getItem('theme')) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }
};

// Mobile nav toggle
const navToggle = () => {
  const btn = document.getElementById('mobile-menu-toggle');
  const dropdown = document.getElementById('mobile-menu-dropdown');
  const navbar = document.querySelector('.so-nav');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');
  
  if (!btn || !dropdown || !navbar) return;
  
  btn.addEventListener('click', () => {
    dropdown.classList.toggle('hidden');
    navbar.classList.toggle('menu-open');
    document.body.classList.toggle('no-scroll');
    menuIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
  });
  
  // Close menu when clicking on a link
  const mobileLinks = dropdown.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      dropdown.classList.add('hidden');
      navbar.classList.remove('menu-open');
      document.body.classList.remove('no-scroll');
      menuIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
    });
  });
};

// Portfolio filters
const portfolioFilters = () => {
  const pills = document.querySelectorAll('[data-filter]');
  const items = document.querySelectorAll('[data-category]');
  if (!pills.length || !items.length) return;
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      const f = pill.getAttribute('data-filter');
      items.forEach(item => {
        const match = f === 'all' || item.getAttribute('data-category').includes(f);
        item.classList.toggle('hidden', !match);
      });
    });
  });
};

// Dropzone upload (client-only)
const setupDropzone = () => {
  const zone = document.querySelector('.dropzone');
  const input = document.querySelector('#referenceImages');
  const list = document.querySelector('.file-list');
  if (!zone || !input || !list) return;
  const maxFiles = 5;

  const render = () => {
    list.innerHTML = '';
    Array.from(input.files).forEach(f => {
      const chip = document.createElement('span');
      chip.className = 'file-chip';
      chip.textContent = `${f.name} (${Math.ceil(f.size/1024)} KB)`;
      list.appendChild(chip);
    });
  };

  const pick = () => input.click();

  zone.addEventListener('click', pick);
  zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('dragover'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
  zone.addEventListener('drop', e => {
    e.preventDefault();
    zone.classList.remove('dragover');
    const files = Array.from(e.dataTransfer.files).slice(0, maxFiles);
    input.files = new DataTransfer();
    const dt = new DataTransfer();
    files.forEach(f => dt.items.add(f));
    input.files = dt.files;
    render();
  });

  input.addEventListener('change', () => {
    if (input.files.length > maxFiles) {
      const dt = new DataTransfer();
      Array.from(input.files).slice(0, maxFiles).forEach(f => dt.items.add(f));
      input.files = dt.files;
      toast(`Limit is ${maxFiles} files. Extra files ignored.`);
    }
    render();
  });
};

// Beautiful notification system
const showNotification = (message, type = 'info') => {
  // Remove any existing notification
  const existing = document.querySelector('.custom-notification');
  if (existing) existing.remove();

  // Create notification element
  const notification = document.createElement('div');
  notification.className = `custom-notification notification-${type}`;
  
  // Icon based on type
  let icon = '';
  if (type === 'success') {
    icon = '<svg class="notification-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>';
  } else if (type === 'error') {
    icon = '<svg class="notification-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
  } else if (type === 'warning') {
    icon = '<svg class="notification-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
  } else {
    icon = '<svg class="notification-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
  }
  
  notification.innerHTML = `
    ${icon}
    <div class="notification-content">
      <div class="notification-message">${message}</div>
    </div>
    <button class="notification-close" aria-label="Close">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </button>
  `;
  
  document.body.appendChild(notification);
  
  // Trigger animation
  setTimeout(() => notification.classList.add('show'), 10);
  
  // Close button
  notification.querySelector('.notification-close').addEventListener('click', () => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  });
  
  // Auto close after 5 seconds
  setTimeout(() => {
    if (notification.classList.contains('show')) {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
};

// Simple toast (kept for compatibility)
const toast = (msg, type = 'info') => {
  showNotification(msg, type);
};

// Form validation with specific field feedback
const setupForms = () => {
  document.querySelectorAll('form[data-validate]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      
      // Helper function to get field label
      const getFieldLabel = (field) => {
        // For radio buttons, find the group label
        if (field.type === 'radio') {
          const radioGroup = field.closest('div').previousElementSibling;
          if (radioGroup && radioGroup.tagName === 'LABEL') {
            return radioGroup.textContent.replace('*', '').trim();
          }
          // Try to find label by walking up
          let parent = field.closest('div');
          while (parent) {
            const label = parent.querySelector('label');
            if (label) return label.textContent.replace('*', '').trim();
            parent = parent.parentElement;
          }
        }
        
        // For other inputs, find associated label
        const label = field.previousElementSibling;
        if (label && label.tagName === 'LABEL') {
          return label.textContent.replace('*', '').trim();
        }
        
        // Try to find label by 'for' attribute
        if (field.id) {
          const labelFor = form.querySelector(`label[for="${field.id}"]`);
          if (labelFor) return labelFor.textContent.replace('*', '').trim();
        }
        
        // Fallback to field name
        return field.name || field.placeholder || 'This field';
      };
      
      // Check required fields
      const required = form.querySelectorAll('[required]');
      let firstError = null;
      let errorFields = [];
      
      for (const field of required) {
        const isEmpty = !field.value.trim();
        const isUncheckedRadio = field.type === 'radio' && !form.querySelector(`input[name="${field.name}"]:checked`);
        
        if (isEmpty || isUncheckedRadio) {
          // Only add radio group once
          if (field.type === 'radio') {
            if (!errorFields.some(f => f.name === field.name)) {
              errorFields.push(field);
              if (!firstError) firstError = field;
            }
          } else {
            errorFields.push(field);
            if (!firstError) firstError = field;
          }
          field.classList.add('error-field');
        } else {
          field.classList.remove('error-field');
        }
      }
      
      if (firstError) {
        firstError.focus();
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Create specific error message
        if (errorFields.length === 1) {
          const fieldLabel = getFieldLabel(errorFields[0]);
          showNotification(`Please select or fill in: ${fieldLabel}`, 'error');
        } else if (errorFields.length === 2) {
          const label1 = getFieldLabel(errorFields[0]);
          const label2 = getFieldLabel(errorFields[1]);
          showNotification(`Please select or fill in: ${label1} and ${label2}`, 'error');
        } else {
          const firstLabels = errorFields.slice(0, 2).map(f => getFieldLabel(f)).join(', ');
          const remaining = errorFields.length - 2;
          showNotification(`Please fill in: ${firstLabels} and ${remaining} more field${remaining > 1 ? 's' : ''}`, 'error');
        }
        return;
      }
      
      // Email validation
      const emailFields = form.querySelectorAll('input[type="email"]');
      for (const field of emailFields) {
        if (field.value && !field.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
          field.focus();
          field.classList.add('error-field');
          showNotification('Please enter a valid email address', 'error');
          return;
        }
      }
      
      // Success
      showNotification('Thank you! Your request has been submitted successfully. We\'ll get back to you within 24 hours.', 'success');
      
      // Reset form after a short delay
      setTimeout(() => {
        form.reset();
        form.querySelectorAll('.error-field').forEach(el => el.classList.remove('error-field'));
        // Clear file chips if present
        const list = form.querySelector('.file-list');
        if (list) list.innerHTML = '';
      }, 1000);
    });
    
    // Remove error styling on input
    form.querySelectorAll('input, textarea, select').forEach(field => {
      field.addEventListener('input', () => {
        field.classList.remove('error-field');
      });
      
      // For radio buttons, remove error when any in group is selected
      if (field.type === 'radio') {
        field.addEventListener('change', () => {
          form.querySelectorAll(`input[name="${field.name}"]`).forEach(radio => {
            radio.classList.remove('error-field');
          });
        });
      }
    });
  });
};

// Scroll animations
const setupScrollAnimations = () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe cards and sections (not the hero)
  document.querySelectorAll('.card, section:not(.hero)').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
};

// Smooth scroll for anchor links
const setupSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
};

// Init on DOM ready
window.addEventListener('DOMContentLoaded', () => {
  initBanner();
  initTheme();
  navToggle();
  portfolioFilters();
  setupDropzone();
  setupForms();
  setupScrollAnimations();
  setupSmoothScroll();
});
