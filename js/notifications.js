/* =============================================
   BOOKSTORE - NOTIFICATIONS/TOAST
   ============================================= */

// Show notification toast
function showNotification(message, type = 'info', duration = 3000) {
  const container = document.querySelector('.toast-container') || createToastContainer();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div class="d-flex justify-content-between align-items-center">
      <div class="d-flex align-items-center gap-2">
        ${getNotificationIcon(type)}
        <span>${message}</span>
      </div>
      <button type="button" class="btn-close" style="cursor: pointer;" onclick="this.parentElement.parentElement.remove()"></button>
    </div>
  `;

  container.appendChild(toast);

  // Auto remove after duration
  setTimeout(() => {
    if (toast.parentElement) {
      toast.remove();
    }
  }, duration);

  return toast;
}

// Get icon for notification type
function getNotificationIcon(type) {
  const icons = {
    success: '<i class="fas fa-check-circle"></i>',
    error: '<i class="fas fa-times-circle"></i>',
    warning: '<i class="fas fa-exclamation-circle"></i>',
    info: '<i class="fas fa-info-circle"></i>'
  };
  return icons[type] || icons.info;
}

// Create toast container if not exists
function createToastContainer() {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  return container;
}

// Clear all toasts
function clearAllToasts() {
  const container = document.querySelector('.toast-container');
  if (container) {
    container.innerHTML = '';
  }
}

// Show success notification
function showSuccess(message, duration = 3000) {
  showNotification(message, 'success', duration);
}

// Show error notification
function showError(message, duration = 3000) {
  showNotification(message, 'error', duration);
}

// Show warning notification
function showWarning(message, duration = 3000) {
  showNotification(message, 'warning', duration);
}

// Show info notification
function showInfo(message, duration = 3000) {
  showNotification(message, 'info', duration);
}

// Initialize toast container on load
document.addEventListener('DOMContentLoaded', function () {
  createToastContainer();
});
