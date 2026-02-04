
document.addEventListener('DOMContentLoaded', function() {
const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');
    const continueBtn = document.getElementById('continueBtn');
    const forgotForm1=document.getElementById("forgotForm1")
    const forgotForm2=document.getElementById("forgotForm2")

    // hide page2 by default
    page2.style.display = 'none';
if (continueBtn) {
  continueBtn.addEventListener('click', () => {
    const emailInput = forgotForm1.querySelector('input[name="email"]');
    clearError(emailInput);

    if (!emailInput.value) {
      showError(emailInput, "Email is required.");
    } else if (!isValidEmail(emailInput.value)) {
      showError(emailInput, "Please enter a valid email.");
    } else {
      // If email is valid, switch to page 2
      page1.style.display = 'none';
      page2.style.display = 'block';
    }
  });
}
forgotForm2.addEventListener("submit", function(e) {
        e.preventDefault();
        const passwordInput = forgotForm2.querySelector('input[name="password"]');
        clearError(passwordInput);

        if (!passwordInput.value) {
            showError(passwordInput, "Password is required.");
        } else if (passwordInput.value.length < 6) {
            showError(passwordInput, "Password must be at least 6 characters.");
        } else {
            window.location.href = '/Monovent/html/reset_password.php';
        }
    });

    const returnLinks = document.querySelectorAll('.redirect-text a');
  returnLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      if (this.getAttribute('href') === '/Monovent/html/signup.html') {
        // Allow navigation to signup.html for page1's return link
        return;
      }
      // For other links (e.g., page2's return), prevent default and toggle pages
      e.preventDefault();
      page1.style.display = 'block';
      page2.style.display = 'none';
    });
  });
}); 
   function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

    
    function showError(input, message) {
        // Create error element
        const error = document.createElement('div');
        error.className = 'error-message';
        error.textContent = message;
        
        // Style the error message to match your theme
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
        
        // Add error styling to input
        input.style.borderColor = '#ff6b6b';
        input.style.background = 'rgba(255, 107, 107, 0.1)';
        
        // Insert error message after the input
        input.parentNode.insertBefore(error, input.nextSibling);
        
        // Add event listener to remove error when user starts typing
        input.addEventListener('input', function() {
            if (this.nextSibling && this.nextSibling.className === 'error-message') {
                this.nextSibling.remove();
                this.style.borderColor = 'rgba(255, 255, 255, 0.6)';
                this.style.background = 'rgba(255, 255, 255, 0.15)';
            }
        });
    }
    
 function clearError() {
        // Remove all error messages
        const errors = document.querySelectorAll('.error-message');
        errors.forEach(error => error.remove());
        
        // Reset input styling
        const inputs = document.querySelectorAll('input');
        inputs.forEach(input => {
            input.style.borderColor = 'rgba(255, 255, 255, 0.6)';
            input.style.background = 'rgba(255, 255, 255, 0.15)';
        });
    }