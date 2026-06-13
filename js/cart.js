/* =============================================
   BOOKSTORE - CART MANAGEMENT
   ============================================= */

// Cart key for localStorage
const CART_KEY = 'bookstore_cart';

// Get cart from localStorage
function getCart() {
  const cart = localStorage.getItem(CART_KEY);
  return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
  window.dispatchEvent(new CustomEvent('cartUpdated'));
}

// Add item to cart
function addToCart(bookId, quantity = 1) {
  const book = getBookById(bookId);
  if (!book) {
    showNotification('Book not found', 'error');
    return false;
  }

  const cart = getCart();
  const existingItem = cart.find(item => item.id === bookId);

  if (existingItem) {
    existingItem.quantity += quantity;
    showNotification(`Updated ${book.title} quantity in cart`, 'info');
  } else {
    cart.push({
      id: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      category: book.category,
      image: book.image,
      quantity: quantity
    });
    showNotification(`${book.title} added to cart`, 'success');
  }

  saveCart(cart);
  return true;
}

// Remove item from cart
function removeFromCart(bookId) {
  let cart = getCart();
  const book = getBookById(bookId);
  cart = cart.filter(item => item.id !== bookId);
  saveCart(cart);
  if (book) {
    showNotification(`${book.title} removed from cart`, 'info');
  }
}

// Update cart item quantity
function updateCartQuantity(bookId, quantity) {
  const cart = getCart();
  const item = cart.find(item => item.id === bookId);

  if (item) {
    if (quantity <= 0) {
      removeFromCart(bookId);
    } else {
      item.quantity = quantity;
      saveCart(cart);
    }
  }
}

// Clear cart
function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartBadge();
  window.dispatchEvent(new CustomEvent('cartUpdated'));
  showNotification('Cart cleared', 'info');
}

// Get cart count
function getCartCount() {
  return getCart().length;
}

// Get cart item quantity
function getCartItemQuantity(bookId) {
  const cart = getCart();
  const item = cart.find(item => item.id === bookId);
  return item ? item.quantity : 0;
}

// Apply coupon (example)
function applyCoupon(couponCode) {
  const validCoupons = {
    'SAVE10': 0.10,
    'SAVE20': 0.20,
    'SUMMER50': 0.50,
    'WELCOME15': 0.15
  };

  if (validCoupons[couponCode]) {
    return validCoupons[couponCode];
    showNotification(`Coupon ${couponCode} applied!`, 'success');
  } else {
    showNotification('Invalid coupon code', 'error');
    return 0;
  }
}

// Calculate discount
function calculateDiscount(total, discountPercent) {
  return total * (discountPercent / 100);
}

// Export cart as order
function exportCartAsOrder() {
  const cart = getCart();
  if (cart.length === 0) {
    showNotification('Cart is empty', 'warning');
    return null;
  }

  const order = {
    orderId: generateId(),
    date: new Date().toLocaleString(),
    items: cart,
    total: getCartTotal(),
    status: 'Pending'
  };

  return order;
}
