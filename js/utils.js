/* =============================================
   BOOKSTORE - UTILITY FUNCTIONS
   ============================================= */

// Store and retrieve books data
let allBooks = [];

// Load books from JSON
async function loadBooks() {
  try {
    const response = await fetch('data/books.json');
    if (!response.ok) throw new Error('Failed to load books');
    allBooks = await response.json();
    return allBooks;
  } catch (error) {
    console.error('Error loading books:', error);
    showNotification('Failed to load books', 'error');
    return [];
  }
}

// Get book by ID
function getBookById(id) {
  return allBooks.find(book => book.id === parseInt(id));
}

// Get all unique categories
function getCategories() {
  return [...new Set(allBooks.map(book => book.category))].sort();
}

// Format currency
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}

// Format price for display
function formatPrice(price) {
  return formatCurrency(price);
}

// Generate star rating HTML
function generateRatingStars(rating) {
  let stars = '';
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars += '<i class="fas fa-star"></i>';
    } else if (i === fullStars && hasHalfStar) {
      stars += '<i class="fas fa-star-half-alt"></i>';
    } else {
      stars += '<i class="far fa-star"></i>';
    }
  }

  return stars + ` <span class="ms-2">(${rating}/5)</span>`;
}

// Get default book image based on category
function getBookImage(category) {
  const gradients = {
    'Classic': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'Fantasy': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'Science Fiction': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'Dystopian': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'Romance': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'Thriller': 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    'Contemporary': 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    'Non-Fiction': 'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)',
    'Historical': 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)'
  };
  return gradients[category] || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
}

// Truncate text
function truncateText(text, length) {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}

// Check if user is logged in
function isLoggedIn() {
  return localStorage.getItem('userLogged') === 'true';
}

// Get logged in user
function getLoggedInUser() {
  return localStorage.getItem('loggedInUser');
}

// Scroll to top smoothly
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Debounce function
function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

// Generate UUID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Validate email
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Validate phone
function isValidPhone(phone) {
  const re = /^[\d\-\+\s\(\)]{10,}$/;
  return re.test(phone);
}

// Capitalize first letter
function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// Get total cart items
function getTotalCartItems() {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.quantity, 0);
}

// Get cart total price
function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Update cart badge
function updateCartBadge() {
  const badge = document.querySelector('.cart-count');
  if (badge) {
    const count = getTotalCartItems();
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-block' : 'none';
  }
}

// Highlight active nav link
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
  setActiveNavLink();
  updateCartBadge();

  // Update cart badge on storage change
  window.addEventListener('storage', function () {
    updateCartBadge();
  });
});
