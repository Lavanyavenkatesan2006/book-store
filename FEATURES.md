# BookStore - Complete Features Documentation

## 📋 Table of Contents
1. [Page Features](#page-features)
2. [JavaScript Functions](#javascript-functions)
3. [CSS Components](#css-components)
4. [Data Management](#data-management)
5. [API Reference](#api-reference)

---

## 🏠 Page Features

### 1. Home Page (index.html)

**Sections:**
- Hero section with CTA button
- Why Choose Us (4 feature boxes)
- Stats section (books, customers, authors)
- Featured books carousel (4 books)
- Customer testimonials (3 cards)
- Newsletter subscription
- Footer with links

**Interactive Features:**
- Search featured books
- Add books directly to cart
- Subscribe to newsletter
- Social media links

```html
<!-- Main components -->
<hero-section>
<feature-boxes> × 4
<stats-row> × 3
<featured-books> × 4
<testimonial-cards> × 3
<newsletter-form>
<footer>
```

---

### 2. Books Page (books.html)

**Features:**
- Search bar (real-time, debounced)
- Category filter dropdown
- Sort options (6 choices)
- 20 book cards in responsive grid
- "No books found" message

**Search Functionality:**
```javascript
// Searches: title, author, description
searchBooks('fantasy')  // Case-insensitive
filterBooks(query, category, sortBy)
```

**Sort Options:**
- By Title (A-Z)
- Price: Low to High
- Price: High to Low
- Highest Rated
- Newest (by year)

**Responsive Grid:**
- 1 column (mobile < 576px)
- 2 columns (tablet 576-768px)
- 3 columns (desktop 768-1200px)
- 4 columns (large > 1200px)

---

### 3. Book Details Page (book-details.html)

**Displays:**
- Book cover image (gradient placeholder)
- Title and author
- Category badge and stock badge
- Full rating with stars
- Price display
- Book information (publisher, year, pages, category)
- Full description
- Quantity selector (1-10)
- Add to cart button
- "In cart" indicator
- Share buttons (Facebook, Twitter, Pinterest, Email)
- Related books section (4 books)

**Share Functionality:**
```javascript
sharePage('facebook')
sharePage('twitter')
sharePage('pinterest')
sharePage('email')
```

**Related Books:**
- Same category
- Maximum 4 books
- Clickable cards

---

### 4. Categories Page (categories.html)

**Features:**
- Category cards (colorful gradients)
- Book count per category
- Hover effects
- Modal preview of books in category
- Responsive 3-column grid

**Category Colors:**
```javascript
categoryColors = {
  'Classic': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'Fantasy': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  // ... more colors
}
```

**Interactive Modal:**
- Shows all books in selected category
- Displays book count
- Add to cart from modal

---

### 5. Shopping Cart Page (cart.html)

**Features:**
- Cart items list with:
  - Product image
  - Title and author
  - Category badge
  - Unit price
  - Quantity selector (+/- buttons)
  - Item total
  - Remove button
  
- Order summary sidebar:
  - Subtotal
  - Discount (if coupon applied)
  - Shipping cost ($5, free over $50)
  - Total price
  - Coupon input field

**Cart Operations:**
```javascript
updateQuantity(bookId, quantity)
removeItem(bookId)
applyCouponCode()
proceedToCheckout()
```

**Coupon System:**
- SAVE10: 10% discount
- SAVE20: 20% discount
- SUMMER50: 50% discount
- WELCOME15: 15% discount

**Empty Cart State:**
- Shows empty message with icon
- Link to browse books

---

### 6. Login Page (login.html)

**Form Fields:**
- Email address (validated)
- Password (min 6 chars)
- Remember me checkbox
- Forgot password link

**Features:**
- Real-time field validation
- Form validation on submit
- Error message display
- Social login placeholders (Google, Facebook)
- Link to register page

**Validation Rules:**
```javascript
validateLoginForm()
// Returns: {valid: boolean, errors: array}
```

**Remember Email:**
- Saves to localStorage
- Loads on next visit

---

### 7. Register Page (register.html)

**Form Fields:**
- Full name (3+ chars)
- Email address
- Password (6+ chars, 1 uppercase, 1 number)
- Confirm password
- Terms & conditions checkbox

**Features:**
- Real-time validation
- Password strength meter (weak/medium/strong)
- Confirm password matching
- Terms acceptance required
- Error message display
- Link to login page

**Password Strength Indicator:**
- Weak (red): < 6 chars OR missing requirements
- Medium (yellow): 6+ chars with uppercase and number
- Strong (green): 8+ chars with uppercase, number, and special char

---

### 8. Contact Page (contact.html)

**Sections:**

A. **Contact Information:**
   - Address box
   - Phone numbers (2)
   - Email addresses (2)

B. **Contact Form:**
   - Full name
   - Email address
   - Subject
   - Message textarea
   - File attachment (optional)
   - Newsletter subscription checkbox

C. **FAQ Section:**
   - 4 accordion items
   - Expandable Q&A
   - Bootstrap accordion

D. **Map Placeholder:**
   - Google Maps integration ready

**Form Validation:**
```javascript
validateContactForm()
// Validates: name, email, subject, message length
```

**Contact Submission:**
```javascript
handleContactSubmit(formData)
// Saves to localStorage
// Shows success message
```

---

## 🔧 JavaScript Functions

### File: utils.js

**Data Loading:**
```javascript
loadBooks()              // Loads from books.json
getBookById(id)          // Returns book object
getCategories()          // Returns unique categories array
```

**Formatting:**
```javascript
formatCurrency(amount)   // Returns "$XX.XX"
formatPrice(price)       // Alias for formatCurrency
truncateText(text, len)  // Truncates with "..."
capitalizeFirstLetter(str)
```

**UI Helpers:**
```javascript
generateRatingStars(rating)    // Returns HTML stars
getBookImage(category)         // Returns gradient CSS
scrollToTop()                  // Smooth scroll to top
setActiveNavLink()             // Highlights current page
updateCartBadge()              // Updates cart count
```

**Validation:**
```javascript
isValidEmail(email)            // Email regex check
isValidPhone(phone)            // Phone regex check
isLoggedIn()                   // Checks localStorage
getLoggedInUser()              // Returns user email
```

**Utilities:**
```javascript
debounce(func, delay)          // Debounces function calls
generateId()                   // Creates unique ID
getTotalCartItems()            // Sum of quantities
getCartTotal()                 // Sum of prices
```

---

### File: main.js

**Dark Mode:**
```javascript
initializeDarkMode()           // Loads saved preference
toggleDarkMode()               // Toggles dark/light
updateDarkModeButton()         // Updates button text
```

**Authentication:**
```javascript
handleLogin(email, password)   // Logs in user
handleRegister(name, email, pw) // Registers user
handleLogout()                 // Logs out user
updateUserStatus()             // Updates navbar display
```

**App Initialization:**
```javascript
initializeApp()                // Runs all init functions
initializeNavigation()         // Sets up navbar
initializeCarousel()           // Initializes carousels
initializeTooltips()           // Bootstrap tooltips
initializePopovers()           // Bootstrap popovers
```

**Contact:**
```javascript
handleContactSubmit(data)      // Saves contact form
subscribeNewsletter(email)     // Saves subscription
```

**Utilities:**
```javascript
printPage()                    // Prints page
exportToPDF()                  // PDF export (placeholder)
sharePage(platform)            // Share on social
rateUs()                       // Rating popup
```

---

### File: books.js

**Search & Filter:**
```javascript
filterBooks(query, category, sortBy)
// Returns filtered array

searchBooks(query)             // Debounced search
```

**Display Generation:**
```javascript
generateBookCard(book)         // Returns card HTML
generateBookDetail(bookId)     // Returns detail page HTML
generateRelatedBooks(bookId)   // Loads related books
generateBooksGrid(books, id)   // Renders multiple cards
```

**Page Initialization:**
```javascript
initBooksPage()                // Sets up books page
```

---

### File: cart.js

**Cart Management:**
```javascript
getCart()                      // Gets from localStorage
saveCart(cart)                 // Saves to localStorage
addToCart(bookId, quantity)    // Adds item
removeFromCart(bookId)         // Removes item
updateCartQuantity(bookId, qty)
clearCart()                    // Empties cart
```

**Cart Information:**
```javascript
getCartCount()                 // Number of items
getCartItemQuantity(bookId)    // Item's quantity
getCartTotal()                 // Total price
```

**Promotions:**
```javascript
applyCoupon(code)              // Applies coupon
calculateDiscount(total, percent)
exportCartAsOrder()            // Creates order object
```

---

### File: notifications.js

**Toast Display:**
```javascript
showNotification(msg, type, duration)
showSuccess(msg, duration)
showError(msg, duration)
showWarning(msg, duration)
showInfo(msg, duration)
```

**Toast Management:**
```javascript
createToastContainer()         // Creates container
clearAllToasts()               // Removes all toasts
getNotificationIcon(type)      // Returns icon HTML
```

---

### File: form-validation.js

**Form Validators:**
```javascript
validateLoginForm()            // Returns {valid, errors}
validateRegisterForm()
validateContactForm()
validateCheckoutForm()
```

**Field Validation:**
```javascript
validateFormField(fieldId, type)
// Types: email, phone, required, password, etc.
```

**Form Management:**
```javascript
displayFormErrors(errors, containerId)
clearFormErrors(containerId)
addRealtimeValidation()
```

---

## 🎨 CSS Components

### Layout Classes
```css
.container-custom              /* Max 1200px */
.hero-section                  /* Full-width hero */
.search-section                /* Search & filter */
```

### Card Styles
```css
.book-card                     /* Product card */
.testimonial-card              /* Review card */
.contact-info-box              /* Info box */
.feature-box                   /* Feature card */
.category-card                 /* Category card */
.auth-card                     /* Login/register card */
```

### Form Styles
```css
.form-control                  /* Input fields */
.form-label                    /* Labels */
.filter-btn                    /* Filter buttons */
.search-input                  /* Search inputs */
```

### Utility Classes
```css
.text-primary                  /* Brand color */
.bg-light-primary              /* Light background */
.no-books                      /* Empty state */
.empty-state                   /* Empty container */
.page-title                    /* Page heading */
.section-title                 /* Section heading */
```

### Animation Classes
```css
@keyframes slideInDown         /* H1 animation */
@keyframes slideInUp           /* P animation */
@keyframes slideIn             /* Toast animation */
@keyframes spin                /* Spinner */
```

---

## 💾 Data Management

### localStorage Keys

**Cart:**
```javascript
localStorage.bookstore_cart = JSON.stringify([
  {id, title, author, price, category, quantity, ...}
])
```

**User:**
```javascript
localStorage.userLogged = 'true'|'false'
localStorage.loggedInUser = 'email@example.com'
localStorage.userName = 'John Doe'
localStorage.rememberEmail = 'email@example.com'
```

**Preferences:**
```javascript
localStorage.bookstore_darkMode = 'true'|'false'
```

**Form Data:**
```javascript
localStorage.contacts = JSON.stringify([
  {id, name, email, subject, message, date, status}
])
localStorage.subscribers = JSON.stringify([
  'email1@example.com',
  'email2@example.com'
])
```

### books.json Structure
```json
{
  "id": 1,
  "title": "String",
  "author": "String",
  "price": 12.99,
  "category": "Genre",
  "rating": 4.5,
  "image": "filename.jpg",
  "description": "String",
  "pages": 300,
  "publisher": "String",
  "year": 2024
}
```

---

## 🔌 API Reference

### Event Listeners

**Custom Events:**
```javascript
window.addEventListener('cartUpdated', function() {
  // Triggered when cart changes
})
```

**Storage Events:**
```javascript
window.addEventListener('storage', function(e) {
  // Triggered when localStorage changes in other tabs
})
```

**DOM Events:**
```javascript
// Click handlers on buttons
// Change handlers on selects
// Input handlers on search
// Submit handlers on forms
```

### Bootstrap Methods
```javascript
new bootstrap.Carousel(element)
new bootstrap.Modal(element)
new bootstrap.Tooltip(element)
new bootstrap.Popover(element)
```

---

## 📊 Statistics & Metrics

**Code Statistics:**
- HTML Files: 8
- CSS Lines: 1000+
- JavaScript Lines: 2000+
- JSON Entries: 20 books
- Responsive Breakpoints: 4
- Font Awesome Icons: 50+
- Form Validation Rules: 10+

**Feature Count:**
- Pages: 8
- Functions: 100+
- CSS Classes: 50+
- localStorage Keys: 10
- Toast Types: 4
- Coupon Codes: 4
- Book Categories: 9

---

## 🚀 Performance Tips

**Optimization:**
- Debounced search (300ms)
- Efficient localStorage
- Minimal DOM manipulation
- Smooth CSS transitions
- Responsive image handling
- Lazy loading ready

**Best Practices:**
- Event delegation
- Function memoization
- Efficient selectors
- CSS variables
- Mobile-first approach

---

## 🔒 Security Considerations

**Client-Side Only:**
- No real backend authentication
- Passwords stored in localStorage (demo only)
- No encryption
- For production, use proper backend

**Form Validation:**
- Client-side validation
- Regular expressions
- Length checks
- Format validation

---

This documentation covers all major features and functions. For specific implementation details, refer to the source code comments.
