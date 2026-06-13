/* =============================================
   BOOKSTORE - BOOKS FUNCTIONALITY
   ============================================= */

// Filter and search books
function filterBooks(query = '', category = '', sortBy = 'title') {
  let filtered = [...allBooks];

  // Filter by search query
  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(book =>
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.description.toLowerCase().includes(q)
    );
  }

  // Filter by category
  if (category && category !== 'all') {
    filtered = filtered.filter(book => book.category === category);
  }

  // Sort books
  switch (sortBy) {
    case 'price-low':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      filtered.sort((a, b) => b.year - a.year);
      break;
    case 'title':
    default:
      filtered.sort((a, b) => a.title.localeCompare(b.title));
      break;
  }

  return filtered;
}

// Generate book card HTML
function generateBookCard(book) {
  const inCart = getCartItemQuantity(book.id) > 0;
  const cartCount = getCartItemQuantity(book.id);

  return `
    <div class="col-12 col-sm-6 col-lg-4 col-xl-3 mb-4">
      <div class="card book-card h-100">
        <div class="book-card-image" style="background: ${getBookImage(book.category)}">
          <i class="fas fa-book"></i>
        </div>
        <div class="card-body d-flex flex-column">
          <h5 class="book-title">${book.title}</h5>
          <p class="book-author"><i class="fas fa-user"></i> ${book.author}</p>
          <div class="book-rating mb-2">${generateRatingStars(book.rating)}</div>
          <p class="book-price">${formatPrice(book.price)}</p>
          <p class="text-muted small">${book.category}</p>
          <div class="book-actions mt-auto">
            <a href="book-details.html?id=${book.id}" class="btn-primary-custom">
              <i class="fas fa-eye"></i> View
            </a>
            <button class="btn-secondary-custom" onclick="addToCart(${book.id}, 1)">
              <i class="fas fa-shopping-cart"></i>
            </button>
          </div>
          ${inCart ? `<small class="text-primary mt-2"><i class="fas fa-check"></i> In cart (${cartCount})</small>` : ''}
        </div>
      </div>
    </div>
  `;
}

// Generate book detail page
function generateBookDetail(bookId) {
  const book = getBookById(bookId);
  if (!book) {
    return `
      <div class="container my-5">
        <div class="alert alert-danger">
          <h4><i class="fas fa-exclamation-circle"></i> Book not found</h4>
          <p>The book you're looking for doesn't exist.</p>
          <a href="books.html" class="btn btn-primary">Back to Books</a>
        </div>
      </div>
    `;
  }

  const inCart = getCartItemQuantity(book.id);

  return `
    <div class="container my-5">
      <nav aria-label="breadcrumb">
        <ol class="breadcrumb">
          <li class="breadcrumb-item"><a href="index.html">Home</a></li>
          <li class="breadcrumb-item"><a href="books.html">Books</a></li>
          <li class="breadcrumb-item active">${book.title}</li>
        </ol>
      </nav>

      <div class="row">
        <div class="col-lg-4 mb-4">
          <div class="book-card-image" style="background: ${getBookImage(book.category)}; height: 500px;">
            <i class="fas fa-book" style="font-size: 8rem;"></i>
          </div>
        </div>
        <div class="col-lg-8">
          <h1 class="page-title mb-2">${book.title}</h1>
          <p class="h5 text-primary mb-3">
            <i class="fas fa-user"></i> by <strong>${book.author}</strong>
          </p>

          <div class="mb-4">
            <span class="badge badge-primary">${book.category}</span>
            <span class="badge badge-success">In Stock</span>
          </div>

          <div class="mb-4">
            <div class="book-rating mb-3">
              ${generateRatingStars(book.rating)}
            </div>
          </div>

          <div class="mb-4">
            <h3 class="book-price">${formatPrice(book.price)}</h3>
          </div>

          <div class="mb-4">
            <h5>Book Details</h5>
            <ul class="list-unstyled">
              <li><strong>Publisher:</strong> ${book.publisher}</li>
              <li><strong>Year:</strong> ${book.year}</li>
              <li><strong>Pages:</strong> ${book.pages}</li>
              <li><strong>Category:</strong> ${book.category}</li>
            </ul>
          </div>

          <div class="mb-4">
            <h5>Description</h5>
            <p class="lead">${book.description}</p>
          </div>

          <div class="d-flex gap-3 mb-4">
            <input type="number" id="quantityInput" class="form-control" style="max-width: 100px;" value="1" min="1" max="10">
            <button class="btn-primary-custom" style="padding: 12px 30px;" onclick="addToCartWithQuantity(${book.id})">
              <i class="fas fa-shopping-cart"></i> Add to Cart
            </button>
          </div>

          ${inCart ? `
            <div class="alert alert-success">
              <i class="fas fa-check"></i> This book is in your cart (${inCart} item${inCart > 1 ? 's' : ''})
            </div>
          ` : ''}

          <div class="mt-4 p-3 bg-light rounded">
            <h6 class="mb-3">Share this book:</h6>
            <div class="d-flex gap-2">
              <button class="btn btn-sm btn-primary" title="Share on Facebook">
                <i class="fab fa-facebook"></i>
              </button>
              <button class="btn btn-sm btn-info" title="Share on Twitter">
                <i class="fab fa-twitter"></i>
              </button>
              <button class="btn btn-sm btn-danger" title="Share on Pinterest">
                <i class="fab fa-pinterest"></i>
              </button>
              <button class="btn btn-sm btn-secondary" title="Copy link">
                <i class="fas fa-link"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="row mt-5">
        <div class="col-lg-12">
          <h3 class="section-title">You Might Also Like</h3>
          <div id="relatedBooks" class="row"></div>
        </div>
      </div>
    </div>
  `;
}

// Generate related books
function generateRelatedBooks(bookId) {
  const book = getBookById(bookId);
  if (!book) return;

  const related = allBooks
    .filter(b => b.id !== bookId && b.category === book.category)
    .slice(0, 4);

  const container = document.getElementById('relatedBooks');
  if (container) {
    container.innerHTML = related.length > 0
      ? related.map(b => generateBookCard(b)).join('')
      : '<div class="col-12"><p class="text-muted">No related books found</p></div>';
  }
}

// Add to cart with quantity
function addToCartWithQuantity(bookId) {
  const quantityInput = document.getElementById('quantityInput');
  const quantity = parseInt(quantityInput?.value) || 1;

  if (quantity <= 0) {
    showError('Please enter a valid quantity');
    return;
  }

  addToCart(bookId, quantity);
}

// Generate books grid
function generateBooksGrid(books, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (books.length === 0) {
    container.innerHTML = `
      <div class="col-12">
        <div class="no-books">
          <i class="fas fa-book"></i>
          <h3>No books found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = books.map(book => generateBookCard(book)).join('');
}

// Search books with debounce
const searchBooks = debounce(function (query) {
  const category = document.getElementById('categoryFilter')?.value || 'all';
  const sortBy = document.getElementById('sortFilter')?.value || 'title';
  const filtered = filterBooks(query, category !== 'all' ? category : '', sortBy);
  generateBooksGrid(filtered, 'booksGrid');
}, 300);

// Initialize book page
function initBooksPage() {
  // Load all books
  loadBooks().then(() => {
    // Populate categories
    const categorySelect = document.getElementById('categoryFilter');
    if (categorySelect) {
      const categories = getCategories();
      const optionsHtml = `<option value="all">All Categories</option>
        ${categories.map(cat => `<option value="${cat}">${cat}</option>`).join('')}`;
      categorySelect.innerHTML = optionsHtml;
    }

    // Generate initial books
    generateBooksGrid(allBooks, 'booksGrid');

    // Add event listeners
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        searchBooks(this.value);
      });
    }

    if (categoryFilter) {
      categoryFilter.addEventListener('change', function () {
        const query = searchInput?.value || '';
        const filtered = filterBooks(query, this.value !== 'all' ? this.value : '', sortFilter?.value || 'title');
        generateBooksGrid(filtered, 'booksGrid');
      });
    }

    if (sortFilter) {
      sortFilter.addEventListener('change', function () {
        const query = searchInput?.value || '';
        const category = categoryFilter?.value || 'all';
        const filtered = filterBooks(query, category !== 'all' ? category : '', this.value);
        generateBooksGrid(filtered, 'booksGrid');
      });
    }
  });
}
