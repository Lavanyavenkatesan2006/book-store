# BookStore - Complete Responsive Website

A fully functional, responsive Book Store website built with HTML5, CSS3, JavaScript, and Bootstrap 5. This project includes all essential e-commerce features like product browsing, shopping cart, user authentication, and contact management.

## 📋 Features

### ✨ Core Features
- **8 Complete Pages**: Home, Books, Book Details, Categories, Cart, Login, Register, Contact
- **Responsive Design**: Mobile-first approach using Bootstrap 5
- **Dark Mode**: Toggle between light and dark themes with localStorage persistence
- **Shopping Cart**: Full cart functionality with localStorage for data persistence
- **Search & Filter**: Search books by title/author and filter by category
- **Sorting**: Sort books by title, price, rating, or year
- **20 Sample Books**: Pre-loaded books database in JSON format across multiple categories

### 🎨 User Interface
- **Bootstrap 5 Components**: Cards, Navbar, Footer, Modals, Accordions, Badges
- **Font Awesome Icons**: 6.4.0 CDN integration (300+ icons)
- **Modern Design**: Gradient backgrounds, smooth transitions, hover effects
- **Toast Notifications**: Success, error, warning, and info notifications
- **Form Validation**: Real-time field validation for all forms

### 🛒 E-Commerce Features
- **Product Catalog**: Browse, search, and filter 20 books
- **Book Details Page**: Full book information with related recommendations
- **Shopping Cart**: Add/remove items, adjust quantities, live total calculation
- **Coupon System**: Apply discount codes (SAVE10, SAVE20, SUMMER50, WELCOME15)
- **Cart Persistence**: localStorage saves cart across sessions
- **Order Summary**: Subtotal, discount, shipping, and total calculation

### 👤 User Management
- **Login System**: Email and password authentication with validation
- **Register System**: Full registration with password strength meter
- **Form Validation**: Email, phone, password, and text field validation
- **Remember Me**: Option to save email for next login
- **User Dashboard**: Display logged-in user name in navbar

### 📧 Additional Features
- **Contact Form**: Full contact page with validation
- **Newsletter**: Subscribe feature with email collection
- **Category Management**: Dedicated categories page with modal preview
- **FAQs**: Accordion-style FAQ section
- **Responsive Tables**: Cart items displayed in responsive format
- **Social Media**: Share buttons and social login placeholders

### 🔧 Technical Features
- **Pure JavaScript**: No frameworks, vanilla JS for all functionality
- **localStorage**: Persistent storage for cart, dark mode, and user data
- **Debouncing**: Optimized search with debounce function
- **Error Handling**: Comprehensive error messages and logging
- **Performance**: Fast load times with optimized code

## 📁 Project Structure

```
BookStore/
├── index.html                 # Home page with featured books
├── books.html                 # Books listing with search & filter
├── book-details.html          # Individual book details page
├── categories.html            # Category browsing page
├── cart.html                  # Shopping cart management
├── login.html                 # User login page
├── register.html              # User registration page
├── contact.html               # Contact form & FAQs
├── css/
│   └── styles.css             # All custom styles (1000+ lines)
├── js/
│   ├── utils.js               # Utility functions & helpers
│   ├── main.js                # Main app logic & initialization
│   ├── books.js               # Book-related functions
│   ├── cart.js                # Cart management logic
│   ├── notifications.js       # Toast notification system
│   └── form-validation.js     # Form validation functions
├── data/
│   └── books.json             # 20 sample books database
├── images/                    # Placeholder for product images
└── README.md                  # This file
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor (VS Code recommended)
- Local server (optional, for development)

### Installation

1. **Clone or Download** the project
```bash
# If using git
git clone <repository-url>
cd BookStore
```

2. **Open in Browser**
```bash
# Option 1: Direct file opening
# Simply double-click index.html in your file explorer

# Option 2: Using Python local server (recommended)
python -m http.server 8000
# Then visit: http://localhost:8000

# Option 3: Using Node.js http-server
npm install -g http-server
http-server
# Then visit: http://localhost:8080
```

3. **Start Exploring**
   - Open `index.html` in your browser
   - Navigate through all pages using the navbar
   - Test all features (search, filter, cart, etc.)

## 🎯 Usage Guide

### Browsing Books
1. Go to **Books** page
2. Use **Search** box to find books by title or author
3. Use **Category Filter** to browse specific genres
4. Use **Sort** dropdown to arrange by price, rating, or year
5. Click **View** to see book details

### Shopping
1. Click **View** or shopping cart button on book cards
2. Adjust quantity (1-10)
3. Click **Add to Cart** (or shopping cart icon)
4. Proceed to **Cart** page
5. Review items, adjust quantities or remove
6. Apply coupon code if available
7. Click **Proceed to Checkout**

### User Authentication
1. **Login**: Go to Login page, enter credentials
2. **Register**: Go to Register page, create new account
3. **Logout**: Click logout button in navbar (when logged in)
4. Your user name appears in navbar when logged in

### Account Features
- Remember email on login page
- Password strength meter on registration
- Profile display in navbar
- Order tracking placeholder

## 🎨 Customization

### Changing Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
  --primary-color: #e94560;      /* Change brand color */
  --secondary-color: #f8b739;    /* Change accent color */
  --dark-bg: #1a1a1a;           /* Change dark mode background */
}
```

### Modifying Books Data
Edit `data/books.json`:
```json
{
  "id": 21,
  "title": "New Book Title",
  "author": "Author Name",
  "price": 14.99,
  "category": "Genre",
  "rating": 4.5,
  "image": "book-name.jpg",
  "description": "Book description...",
  "pages": 300,
  "publisher": "Publisher Name",
  "year": 2024
}
```

### Adding New Categories
1. Add books with new category in `books.json`
2. Category automatically appears in filter dropdowns
3. No additional code changes needed

### Customizing Styles
- Edit `css/styles.css` for global styles
- Add page-specific styles in `<style>` tags in HTML files
- Maintain responsive design with Bootstrap breakpoints

## 🔐 Form Validation

### Login Form
- Email validation
- Password minimum 6 characters

### Register Form
- Full name (3+ characters)
- Valid email format
- Password (6+ chars, 1 uppercase, 1 number)
- Password confirmation match
- Terms acceptance required

### Contact Form
- Name (2+ characters)
- Valid email
- Subject (5+ characters)
- Message (10+ characters)

### Checkout Form (placeholder)
- Full name
- Valid email and phone
- Complete address
- Valid ZIP code (12345 or 12345-6789 format)
- Credit card number (13-19 digits)

## 💾 localStorage Data

### Cart Data
```javascript
localStorage.getItem('bookstore_cart')
// Stores: [{id, title, author, price, quantity, ...}]
```

### User Data
```javascript
localStorage.getItem('userLogged')      // true/false
localStorage.getItem('loggedInUser')    // email
localStorage.getItem('userName')        // full name
```

### Preferences
```javascript
localStorage.getItem('bookstore_darkMode')  // true/false
localStorage.getItem('rememberEmail')       // email
```

### Other Data
```javascript
localStorage.getItem('contacts')        // Contact submissions
localStorage.getItem('subscribers')     // Newsletter subscribers
```

## 🧪 Testing Checklist

- [ ] All pages load without errors
- [ ] Navigation works on all pages
- [ ] Dark mode toggle works and persists
- [ ] Search finds books correctly
- [ ] Category filter works
- [ ] Sorting changes book order
- [ ] Add to cart works
- [ ] Cart quantity updates correctly
- [ ] Remove from cart works
- [ ] Cart persists on page reload
- [ ] Coupon codes work (SAVE10, SAVE20, etc.)
- [ ] Login form validates
- [ ] Register form validates
- [ ] Contact form works
- [ ] All forms clear after submission
- [ ] Responsive design on mobile
- [ ] All icons display correctly
- [ ] Links work properly

## 🎓 Learning Resources

### Bootstrap 5
- [Bootstrap Documentation](https://getbootstrap.com/docs/5.0/)
- Components used: Grid, Cards, Navbar, Modal, Accordion, Toast

### Font Awesome
- [Font Awesome Icons](https://fontawesome.com/icons)
- 6.4.0 CDN for 300+ icons

### JavaScript Concepts
- localStorage API
- Event listeners
- Array methods (map, filter, find)
- Object destructuring
- Template literals
- Fetch API (for loading JSON)

## 🐛 Troubleshooting

### Books not loading?
- Check if `data/books.json` is in correct path
- Open browser console (F12) for errors
- Ensure local server is running if using fetch

### Dark mode not persisting?
- Check if localStorage is enabled
- Clear browser cache and try again
- Check browser console for errors

### Validation not working?
- Ensure all form fields have correct IDs
- Check `form-validation.js` for field matching
- Open browser console to see validation errors

### Cart not updating?
- Verify `cart.js` is loaded
- Check localStorage quota
- Clear browser data and retry

## 📝 License

This project is free to use and modify. Feel free to customize it for your own projects.

## 🤝 Contributing

Feel free to fork, modify, and improve this project. Some ideas for enhancement:
- Backend integration (Node.js/PHP)
- Payment gateway integration (Stripe, PayPal)
- User profiles and order history
- Book reviews and ratings
- Wishlist feature
- Advanced filtering (price range, rating range)
- Product recommendations
- Email notifications
- Admin dashboard

## 📞 Support

For questions or issues:
1. Check the browser console (F12) for errors
2. Verify file paths are correct
3. Ensure all scripts are loaded
4. Check localStorage for data persistence

## 🌟 Key Highlights

✅ **100% Responsive** - Works perfectly on all devices
✅ **No Dependencies** - Pure JavaScript, no frameworks
✅ **Dark Mode** - Built-in dark theme
✅ **Form Validation** - Comprehensive input validation
✅ **localStorage** - Persistent data storage
✅ **Modern UI** - Beautiful, professional design
✅ **Toast Notifications** - User-friendly feedback
✅ **Well Organized** - Clean file structure
✅ **Well Documented** - Extensive comments in code
✅ **Easily Customizable** - Easy to modify colors, text, data

---

**Made with ❤️ for Book Lovers Everywhere**

**Happy Reading! 📚**
