/* =============================================
   BOOKSTORE - MAIN APPLICATION LOGIC
   ============================================= */

// Dark mode management
const DARK_MODE_KEY = 'bookstore_darkMode';

// Initialize dark mode
function initializeDarkMode() {
  const isDarkMode = localStorage.getItem(DARK_MODE_KEY) === 'true';
  if (isDarkMode) {
    document.body.classList.add('dark-mode');
    updateDarkModeButton();
  }
}

// Toggle dark mode
function toggleDarkMode() {
  const isDarkMode = document.body.classList.toggle('dark-mode');
  localStorage.setItem(DARK_MODE_KEY, isDarkMode);
  updateDarkModeButton();
  showNotification(isDarkMode ? 'Dark mode enabled' : 'Dark mode disabled', 'info');
}

// Update dark mode button appearance
function updateDarkModeButton() {
  const button = document.querySelector('.dark-mode-toggle');
  if (!button) return;

  if (document.body.classList.contains('dark-mode')) {
    button.innerHTML = '<i class="fas fa-sun"></i> Light';
  } else {
    button.innerHTML = '<i class="fas fa-moon"></i> Dark';
  }
}

// Initialize navigation
function initializeNavigation() {
  // Update cart count
  updateCartBadge();

  // Set active nav link
  setActiveNavLink();

  // Add dark mode button to navbar
  const navbar = document.querySelector('.navbar-nav');
  if (navbar) {
    const navbarRight = navbar.parentElement.querySelector('.navbar-right') ||
      navbar.parentElement.lastElementChild;

    if (navbarRight && !document.querySelector('.dark-mode-toggle')) {
      const darkModeButton = document.createElement('button');
      darkModeButton.className = 'dark-mode-toggle';
      darkModeButton.innerHTML = '<i class="fas fa-moon"></i> Dark';
      darkModeButton.onclick = toggleDarkMode;
      darkModeButton.type = 'button';
      navbarRight.appendChild(darkModeButton);
      updateDarkModeButton();
    }
  }
}

// Handle user authentication
function handleLogin(email, password) {
  // Simple validation (in real app, verify with backend)
  if (!email || !password) {
    showError('Please fill in all fields');
    return false;
  }

  // Simulate successful login
  localStorage.setItem('userLogged', 'true');
  localStorage.setItem('loggedInUser', email);
  showSuccess('Login successful!');

  // Redirect to home
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1500);

  return true;
}

// Handle user registration
function handleRegister(fullName, email, password) {
  // Simple validation (in real app, verify with backend)
  if (!fullName || !email || !password) {
    showError('Please fill in all fields');
    return false;
  }

  // Simulate successful registration
  localStorage.setItem('userLogged', 'true');
  localStorage.setItem('loggedInUser', email);
  localStorage.setItem('userName', fullName);
  showSuccess('Registration successful! Welcome ' + fullName);

  // Redirect to home
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1500);

  return true;
}

// Handle logout
function handleLogout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.removeItem('userLogged');
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('userName');
    showSuccess('Logged out successfully');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1000);
  }
}

// Handle contact form submission
function handleContactSubmit(formData) {
  // Save to localStorage (in real app, send to backend)
  let contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
  contacts.push({
    id: generateId(),
    ...formData,
    date: new Date().toLocaleString(),
    status: 'New'
  });
  localStorage.setItem('contacts', JSON.stringify(contacts));

  showSuccess('Thank you for contacting us! We\'ll get back to you soon.');
  return true;
}

// Check user login status in navbar
function updateUserStatus() {
  const userName = localStorage.getItem('userName');
  const userEmail = localStorage.getItem('loggedInUser');
  const isLogged = isLoggedIn();

  const navbarRight = document.querySelector('.navbar-right');
  if (!navbarRight) return;

  const loginLink = navbarRight.querySelector('[href="login.html"]');
  const userStatusDiv = navbarRight.querySelector('.user-status');

  if (isLogged) {
    if (userStatusDiv) {
      userStatusDiv.remove();
    }

    if (loginLink) {
      loginLink.innerHTML = `<i class="fas fa-sign-out-alt"></i> Logout`;
      loginLink.href = '#';
      loginLink.onclick = (e) => {
        e.preventDefault();
        handleLogout();
      };
    }

    // Show user greeting
    const greeting = document.createElement('span');
    greeting.className = 'user-status ms-3';
    greeting.innerHTML = `<i class="fas fa-user-circle"></i> Hi, ${userName || userEmail.split('@')[0]}!`;
    if (loginLink) {
      loginLink.parentElement.insertBefore(greeting, loginLink);
    }
  } else {
    if (loginLink) {
      loginLink.innerHTML = `<i class="fas fa-sign-in-alt"></i> Login`;
      loginLink.href = 'login.html';
      loginLink.onclick = null;
    }
  }
}

// Initialize hero carousel (if exists)
function initializeCarousel() {
  const carousel = document.querySelector('#heroCarousel');
  if (carousel) {
    new bootstrap.Carousel(carousel);
  }
}

// Initialize tooltips
function initializeTooltips() {
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(element => {
    new bootstrap.Tooltip(element);
  });
}

// Initialize popovers
function initializePopovers() {
  document.querySelectorAll('[data-bs-toggle="popover"]').forEach(element => {
    new bootstrap.Popover(element);
  });
}

// Global initialization
function initializeApp() {
  // Initialize dark mode
  initializeDarkMode();

  // Initialize navigation
  initializeNavigation();

  // Update user status
  updateUserStatus();

  // Initialize carousel
  initializeCarousel();

  // Initialize tooltips and popovers
  initializeTooltips();
  initializePopovers();

  // Load books data
  loadBooks();
}

// Page load event
document.addEventListener('DOMContentLoaded', function () {
  initializeApp();
});

// Handle storage change (for dark mode sync across tabs)
window.addEventListener('storage', function (e) {
  if (e.key === DARK_MODE_KEY) {
    initializeDarkMode();
  }
  if (e.key === CART_KEY) {
    updateCartBadge();
  }
  if (e.key === 'userLogged') {
    updateUserStatus();
  }
});

// Smooth scroll for anchor links
document.addEventListener('click', function (e) {
  if (e.target.tagName === 'A' && e.target.hash) {
    const targetId = e.target.hash.substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      e.preventDefault();
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  }
});

// Prevent form submission if invalid
document.addEventListener('submit', function (e) {
  if (e.target.classList.contains('needs-validation')) {
    if (!e.target.checkValidity()) {
      e.preventDefault();
      e.stopPropagation();
    }
    e.target.classList.add('was-validated');
  }
});

// Handle online/offline status
window.addEventListener('online', function () {
  showSuccess('You\'re back online!');
});

window.addEventListener('offline', function () {
  showWarning('You\'re offline. Some features may not work.');
});

// Print page function
function printPage() {
  window.print();
}

// Export to PDF (requires external library, this is placeholder)
function exportToPDF() {
  showWarning('PDF export feature coming soon!');
}

// Share current page
function sharePage(platform) {
  const url = window.location.href;
  const title = document.title;

  const shareUrls = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    email: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`
  };

  if (shareUrls[platform]) {
    window.open(shareUrls[platform], '_blank');
  }
}

// Rate us function
function rateUs() {
  const rating = prompt('Rate our bookstore from 1-5:');
  if (rating && rating >= 1 && rating <= 5) {
    showSuccess(`Thank you for rating us ${rating} stars!`);
  }
}

// Subscribe to newsletter
function subscribeNewsletter(email) {
  if (!email || !isValidEmail(email)) {
    showError('Please enter a valid email address');
    return false;
  }

  let subscribers = JSON.parse(localStorage.getItem('subscribers') || '[]');
  if (subscribers.includes(email)) {
    showWarning('You are already subscribed!');
    return false;
  }

  subscribers.push(email);
  localStorage.setItem('subscribers', JSON.stringify(subscribers));
  showSuccess('Thank you for subscribing to our newsletter!');
  return true;
}
