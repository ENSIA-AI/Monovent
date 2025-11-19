document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loginForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent form submission
        
        // Clear previous errors
        clearErrors();
        
        // Validate all fields
        const isValid = validateForm();
        
        if (isValid) {
            // If form is valid, redirect to verification page
            window.location.href = '/Monovent/html/index.html';
        }
    });
    function validateForm() {
        let isValid = true;
        
        
     
        // Validate Email
        const email = document.querySelector('input[name="email"]');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            showError(email, 'Email is required');
            isValid = false;
        } else if (!emailRegex.test(email.value)) {
            showError(email, 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate Password
        const password = document.querySelector('input[name="password"]');
        
        
        if (!password.value) {
            showError(password, 'Password is required');
            isValid = false;
        } else if (password.value.length < 8) {
            showError(password, 'Password must be at least 8 characters long');
            isValid = false;
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password.value)) {
            showError(password, 'Password must contain at least one uppercase letter, one lowercase letter, and one number');
            isValid = false;
        }
        
        
        
        return isValid;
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
    
    function clearErrors() {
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
    
  
    
    // Add fadeIn animation if not already in your CSS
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
});

// Open popup
document.getElementById("googleLogin").addEventListener("click", () => {
    const popup = document.createElement("div");
    popup.id = "google-popup";
    popup.style = `
        position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
        background:white; padding:20px; border-radius:8px;
        width:250px; text-align:center; box-shadow:0 0 10px rgba(0,0,0,0.3);
    `;

    popup.innerHTML = `
        <h3>Sign in with Google</h3>
        <div id="g-account" style="padding:10px; border:1px solid #ddd; margin:20px 0; cursor:pointer;">
            zahra@gmail.com
        </div>
        <button id="g-cancel">Cancel</button>
    `;

    document.body.appendChild(popup);

    // Login click
    document.getElementById("g-account").onclick = () => {
        popup.remove();
        document.querySelector(".login-form").innerHTML =
            "<p style='color:green;text-align:center;'>✓ Login Successful!</p>";
    };

    // Cancel click
    document.getElementById("g-cancel").onclick = () => popup.remove();
});
