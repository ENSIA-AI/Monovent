document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('resetPasswordForm');
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    clearErrors();
    
    const isValid = validateForm();
    
    if (isValid) {
      submitPasswordReset();
    }
  });

  function validateForm() {
    let isValid = true;
    
    const newPassword = document.querySelector('input[name="newPassword"]');
    if (!newPassword.value) {
      showError(newPassword, 'New password is required');
      isValid = false;
    } else if (newPassword.value.length < 8) {
      showError(newPassword, 'Password must be at least 8 characters long');
      isValid = false;
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(newPassword.value)) {
      showError(newPassword, 'Password must contain uppercase, lowercase, and number');
      isValid = false;
    }
    
    const confirmPassword = document.querySelector('input[name="confirmPassword"]');
    if (!confirmPassword.value) {
      showError(confirmPassword, 'Please confirm your password');
      isValid = false;
    } else if (newPassword.value !== confirmPassword.value) {
      showError(confirmPassword, 'Passwords do not match');
      isValid = false;
    }
    
    return isValid;
  }

  function showError(input, message) {
    const error = document.createElement('div');
    error.className = 'error-message';
    error.textContent = message;
    
    error.style.cssText = `
      color: #ff6b6b;
      font-size: 0.85rem;
      margin-top: -8px;
      margin-bottom: 12px;
      padding: 6px 10px;
      background: rgba(255, 107, 107, 0.1);
      border-radius: 8px;
      border-left: 3px solid #ff6b6b;
      animation: fadeIn 0.3s ease-in-out;
    `;
    
    input.style.borderColor = '#ff6b6b';
    input.style.background = 'rgba(255, 107, 107, 0.1)';
    
    input.parentNode.insertBefore(error, input.nextSibling);
    
    input.addEventListener('input', function() {
      if (this.nextSibling && this.nextSibling.className === 'error-message') {
        this.nextSibling.remove();
        this.style.borderColor = 'rgba(255, 255, 255, 0.6)';
        this.style.background = 'rgba(255, 255, 255, 0.15)';
      }
    });
  }

  function clearErrors() {
    const errors = document.querySelectorAll('.error-message');
    errors.forEach(error => error.remove());
    
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
      input.style.borderColor = 'rgba(255, 255, 255, 0.6)';
      input.style.background = 'rgba(255, 255, 255, 0.15)';
    });
  }

  function submitPasswordReset() {
    const submitBtn = form.querySelector('.btn-submit');
    
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    
    setTimeout(() => {
      alert('✓ Verification code sent to your email!');
      window.location.href = '/Monovent/html/verificationCode.html';
    }, 1500);
  }

  if (!document.querySelector('style[data-validation-animation]')) {
    const style = document.createElement('style');
    style.setAttribute('data-validation-animation', 'true');
    style.textContent = `
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-5px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }

  const confirmPassword = document.querySelector('input[name="confirmPassword"]');
  const newPassword = document.querySelector('input[name="newPassword"]');
  
  confirmPassword.addEventListener('input', function() {
    if (newPassword.value && this.value) {
      if (newPassword.value === this.value) {
        this.style.borderColor = '#4CAF50';
      } else {
        this.style.borderColor = '#ff6b6b';
      }
    }
  });

  newPassword.addEventListener('input', function() {
    const strength = getPasswordStrength(this.value);
    console.log('Password strength:', strength);
  });

  function getPasswordStrength(password) {
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[!@#$%^&*]/.test(password)) strength++;
    
    return ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'][strength] || 'Very Weak';
  }
});