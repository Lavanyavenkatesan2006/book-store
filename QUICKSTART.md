# BookStore - Quick Start Guide

## 🚀 Quick Setup (2 Minutes)

### Step 1: Open the Project
```bash
# Navigate to BookStore folder and open index.html in your browser
# Or use a local server:
python -m http.server 8000
# Then visit: http://localhost:8000
```

### Step 2: Explore the Website
- **Home Page** (`index.html`) - Featured books and overview
- **Books Page** (`books.html`) - Browse all 20 books with search/filter
- **Categories** (`categories.html`) - Browse by book category
- **Book Details** - Click "View" on any book
- **Cart** (`cart.html`) - Manage your shopping cart
- **Login** (`login.html`) - Sign in (demo credentials)
- **Register** (`register.html`) - Create new account
- **Contact** (`contact.html`) - Get in touch

## 🎯 Key Features to Try

### 1. Search & Filter Books
```
- Go to Books page
- Type in search box (searches title, author, description)
- Select category filter
- Choose sort option (price, rating, etc.)
```

### 2. Add to Cart
```
- Click "View" on any book
- Choose quantity (1-10)
- Click "Add to Cart"
- See cart count update in navbar
```

### 3. Manage Cart
```
- Go to Cart page
- Adjust quantity with +/- buttons
- Apply coupon: SAVE10, SAVE20, SUMMER50, WELCOME15
- See total update automatically
```

### 4. Dark Mode
```
- Click Dark/Light button in navbar
- Theme persists on page reload
- All pages support dark mode
```

### 5. User Authentication
```
- Go to Register page
- Fill in details
- Submit to create account
- Go to Login page
- Enter credentials
- Your name appears in navbar
```

## 📊 Sample Data

### 20 Books Included
Categories: Classic, Fantasy, Science Fiction, Dystopian, Romance, Thriller, Contemporary, Non-Fiction, Historical

### Sample Coupon Codes
- `SAVE10` - 10% off
- `SAVE20` - 20% off
- `SUMMER50` - 50% off
- `WELCOME15` - 15% off

## 💾 Data Persistence

All data is stored in browser's localStorage:
- ✅ Shopping cart persists across sessions
- ✅ Dark mode preference saved
- ✅ User login information stored
- ✅ Contact submissions saved
- ✅ Newsletter subscriptions tracked

Clear localStorage:
```javascript
// Open browser console and run:
localStorage.clear()
```

## 🎨 Customization

### Change Brand Color
Edit `css/styles.css`:
```css
:root {
  --primary-color: #e94560;  /* Change this */
}
```

### Add/Edit Books
Edit `data/books.json`:
```json
{
  "id": 21,
  "title": "New Book",
  "author": "Author Name",
  "price": 15.99,
  "category": "Genre",
  "rating": 4.5,
  "description": "...",
  "pages": 300,
  "publisher": "Publisher",
  "year": 2024
}
```

### Change Newsletter Signup
Edit `<input id="newsletterEmail"` in `index.html`:
```javascript
// In main.js newsletter submission
document.querySelector('form')?.addEventListener('submit', function(e) {
  // Your custom newsletter logic
});
```

## 🔍 Browser Console Commands

Use these in browser console (F12 > Console):

```javascript
// Check cart contents
getCart()

// Get total price
getCartTotal()

// Add book to cart
addToCart(1, 1)  // bookId, quantity

// Clear cart
clearCart()

// Check if user logged in
isLoggedIn()

// Get all books
allBooks

// Filter books by category
allBooks.filter(b => b.category === 'Fantasy')

// Get books under $15
allBooks.filter(b => b.price < 15)

// Sort by price
filterBooks('', '', 'price-low')
```

## 📱 Responsive Breakpoints

- **Mobile** (< 576px) - Full width, stacked layout
- **Tablet** (576px - 768px) - 2 columns
- **Desktop** (> 768px) - 3-4 columns
- **Large Desktop** (> 1200px) - 4 columns

## 🧩 File Organization

```
BookStore/
├── HTML Files (8 pages)
├── css/
│   └── styles.css (1000+ lines)
├── js/
│   ├── utils.js (helper functions)
│   ├── main.js (app initialization)
│   ├── books.js (book operations)
│   ├── cart.js (cart logic)
│   ├── notifications.js (toast alerts)
│   └── form-validation.js (input validation)
├── data/
│   └── books.json (20 books)
├── images/ (for product images)
└── README.md
```

## ⚠️ Common Issues & Fixes

### Books not showing?
```javascript
// Open console and check:
allBooks  // Should show array of 20 books
```

### Cart not updating?
- Refresh browser
- Check browser's localStorage quota
- Clear cache: Ctrl+Shift+Delete

### Dark mode not working?
- Check if localStorage is enabled
- Try private/incognito window
- Clear browser data

### Forms not validating?
- Check browser console for errors (F12)
- Verify form field IDs match validation code
- Try different browser

## 📚 Learn More

Inside the code you'll find:
- ✏️ Detailed comments explaining logic
- 📖 Function descriptions
- 🔧 Configuration options
- 💡 Best practices

## 🎓 Educational Value

This project teaches:
- Modern HTML5 structure
- CSS3 features (variables, gradients, flexbox, grid)
- Vanilla JavaScript (ES6+)
- DOM manipulation
- localStorage API
- Form validation
- Responsive design
- Bootstrap 5 framework
- Font Awesome icons
- JSON handling

## 🚀 Next Steps

### To enhance this project:
1. Add backend API (Node.js/Express)
2. Integrate payment gateway
3. Add user profiles
4. Implement review system
5. Add wishlist feature
6. Create admin dashboard
7. Add email notifications
8. Implement real search API
9. Add product recommendations
10. Create mobile app version

## 🎯 Success Checklist

- [ ] All 8 pages load correctly
- [ ] Dark mode works
- [ ] Search/filter functional
- [ ] Cart adds/removes items
- [ ] Forms validate correctly
- [ ] Responsive on mobile
- [ ] Coupon codes work
- [ ] Navigation complete
- [ ] No console errors
- [ ] localStorage working

## 💡 Pro Tips

1. **Test on Multiple Devices**
   - Use DevTools (F12) responsive design mode
   - Test on actual mobile if possible

2. **Check Console Regularly**
   - F12 > Console to see any errors
   - Helps with debugging issues

3. **Use Private/Incognito Mode**
   - Tests localStorage features
   - Avoids cache issues

4. **Explore the Code**
   - Read comments
   - Understand flow
   - Learn best practices

5. **Customize Everything**
   - Change colors
   - Modify content
   - Add features

---

**Ready to explore? Open `index.html` now! 📖✨**

Questions? Check README.md for detailed documentation.
