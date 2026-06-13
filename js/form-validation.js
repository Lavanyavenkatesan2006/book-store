/* =============================================
   BOOKSTORE - FORM VALIDATION
   ============================================= */

// Validate login form
function validateLoginForm() {
  const email = document.getElementById('loginEmail')?.value.trim();
  const password = document.getElementById('loginPassword')?.value.trim();

  const errors = [];

  if (!email) {
    errors.push('Email is required');
  } else if (!isValidEmail(email)) {
    errors.push('Please enter a valid email address');
  }

  if (!password) {
    errors.push('Password is required');
  } else if (password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  return { valid: errors.length === 0, errors };
}

// Validate register form
function validateRegisterForm() {
  const fullName = document.getElementById('fullName')?.value.trim();
  const email = document.getElementById('regEmail')?.value.trim();
  const password = document.getElementById('regPassword')?.value.trim();
  const confirmPassword = document.getElementById('confirmPassword')?.value.trim();
  const terms = document.getElementById('agreeTerms')?.checked;

  const errors = [];

  if (!fullName) {
    errors.push('Full name is required');
  } else if (fullName.length < 3) {
    errors.push('Full name must be at least 3 characters');
  }

  if (!email) {
    errors.push('Email is required');
  } else if (!isValidEmail(email)) {
    errors.push('Please enter a valid email address');
  }

  if (!password) {
    errors.push('Password is required');
  } else if (password.length < 6) {
    errors.push('Password must be at least 6 characters');
  } else if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter and one number');
  }

  if (!confirmPassword) {
    errors.push('Please confirm your password');
  } else if (password !== confirmPassword) {
    errors.push('Passwords do not match');
  }

  if (!terms) {
    errors.push('You must agree to the terms and conditions');
  }

  return { valid: errors.length === 0, errors };
}

// Validate contact form
function validateContactForm() {
  const name = document.getElementById('contactName')?.value.trim();
  const email = document.getElementById('contactEmail')?.value.trim();
  const subject = document.getElementById('contactSubject')?.value.trim();
  const message = document.getElementById('contactMessage')?.value.trim();

  const errors = [];

  if (!name) {
    errors.push('Name is required');
  } else if (name.length < 2) {
    errors.push('Name must be at least 2 characters');
  }

  if (!email) {
    errors.push('Email is required');
  } else if (!isValidEmail(email)) {
    errors.push('Please enter a valid email address');
  }

  if (!subject) {
    errors.push('Subject is required');
  } else if (subject.length < 5) {
    errors.push('Subject must be at least 5 characters');
  }

  if (!message) {
    errors.push('Message is required');
  } else if (message.length < 10) {
    errors.push('Message must be at least 10 characters');
  }

  return { valid: errors.length === 0, errors };
}

// Validate checkout form
function validateCheckoutForm() {
  const fullName = document.getElementById('checkoutName')?.value.trim();
  const email = document.getElementById('checkoutEmail')?.value.trim();
  const phone = document.getElementById('checkoutPhone')?.value.trim();
  const address = document.getElementById('checkoutAddress')?.value.trim();
  const city = document.getElementById('checkoutCity')?.value.trim();
  const zipCode = document.getElementById('checkoutZip')?.value.trim();
  const cardNumber = document.getElementById('cardNumber')?.value.trim();

  const errors = [];

  if (!fullName) {
    errors.push('Full name is required');
  }

  if (!email) {
    errors.push('Email is required');
  } else if (!isValidEmail(email)) {
    errors.push('Please enter a valid email address');
  }

  if (!phone) {
    errors.push('Phone number is required');
  } else if (!isValidPhone(phone)) {
    errors.push('Please enter a valid phone number');
  }

  if (!address) {
    errors.push('Address is required');
  }

  if (!city) {
    errors.push('City is required');
  }

  if (!zipCode) {
    errors.push('ZIP code is required');
  } else if (!/^\d{5}(-\d{4})?$/.test(zipCode)) {
    errors.push('Please enter a valid ZIP code');
  }

  if (!cardNumber) {
    errors.push('Card number is required');
  } else if (!/^\d{13,19}$/.test(cardNumber.replace(/\s/g, ''))) {
    errors.push('Please enter a valid card number');
  }

  return { valid: errors.length === 0, errors };
}

// Display validation errors
function displayFormErrors(errors, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = '';

  if (errors.length === 0) {
    return;
  }

  const alert = document.createElement('div');
  alert.className = 'alert alert-danger';
  alert.innerHTML = `
    <h5><i class="fas fa-exclamation-circle"></i> Please fix the following errors:</h5>
    <ul class="mb-0">
      ${errors.map(error => `<li>${error}</li>`).join('')}
    </ul>
  `;

  container.appendChild(alert);
}

// Clear form errors
function clearFormErrors(containerId) {
  const container = document.getElementById(containerId);
  if (container) {
    container.innerHTML = '';
  }
}

// Validate form field in real-time
function validateFormField(fieldId, validationType) {
  const field = document.getElementById(fieldId);
  if (!field) return true;

  const value = field.value.trim();
  let isValid = false;

  switch (validationType) {
    case 'email':
      isValid = isValidEmail(value);
      break;
    case 'phone':
      isValid = isValidPhone(value);
      break;
    case 'required':
      isValid = value.length > 0;
      break;
    case 'password':
      isValid = value.length >= 6 && /[A-Z]/.test(value) && /[0-9]/.test(value);
      break;
    case 'minLength3':
      isValid = value.length >= 3;
      break;
    case 'minLength5':
      isValid = value.length >= 5;
      break;
    case 'minLength10':
      isValid = value.length >= 10;
      break;
    case 'zipcode':
      isValid = /^\d{5}(-\d{4})?$/.test(value);
      break;
    case 'cardNumber':
      isValid = /^\d{13,19}$/.test(value.replace(/\s/g, ''));
      break;
    default:
      isValid = true;
  }

  // Update field styling
  if (isValid && value) {
    field.classList.remove('is-invalid');
    field.classList.add('is-valid');
  } else if (!isValid && value) {
    field.classList.remove('is-valid');
    field.classList.add('is-invalid');
  } else {
    field.classList.remove('is-valid', 'is-invalid');
  }

  return isValid;
}

// Add real-time validation to form
function addRealtimeValidation() {
  // Email fields
  document.querySelectorAll('[data-validate="email"]').forEach(field => {
    field.addEventListener('blur', function () {
      validateFormField(this.id, 'email');
    });
  });

  // Phone fields
  document.querySelectorAll('[data-validate="phone"]').forEach(field => {
    field.addEventListener('blur', function () {
      validateFormField(this.id, 'phone');
    });
  });

  // Required fields
  document.querySelectorAll('[data-validate="required"]').forEach(field => {
    field.addEventListener('blur', function () {
      validateFormField(this.id, 'required');
    });
  });

  // Password fields
  document.querySelectorAll('[data-validate="password"]').forEach(field => {
    field.addEventListener('blur', function () {
      validateFormField(this.id, 'password');
    });
  });
}

// Initialize validation on page load
document.addEventListener('DOMContentLoaded', function () {
  addRealtimeValidation();
});
