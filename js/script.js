console.log('signup.js loaded');

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('createAccountForm');
    
    form.addEventListener('submit', function(e) {
        clearErrors();
        const isValid = validateForm();

        if (!isValid) {
            e.preventDefault(); // stop ONLY if invalid
        }
        // if valid → form submits naturally to PHP
    });

    function validateForm() {
        let isValid = true;
        
        // Validate Full Name
        const fullName = document.getElementById('fullname');
        if (!fullName.value.trim()) {
            showError(fullName, 'Full name is required');
            isValid = false;
        } else if (fullName.value.trim().length < 2) {
            showError(fullName, 'Full name must be at least 2 characters');
            isValid = false;
        }
        
        // Validate Date of Birth
        const dob = document.querySelector('input[name="date_of_birth"]');
        if (!dob.value) {
            showError(dob, 'Date of birth is required');
            isValid = false;
        } else {
            const birthDate = new Date(dob.value);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            
            // Adjust age if birthday hasn't occurred this year
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            
            if (age < 13) {
                showError(dob, 'You must be at least 13 years old');
                isValid = false;
            }
        }
        
        // Validate Phone Number
        const phone = document.querySelector('input[name="phone"]');
        const phoneRegex = /^(05|06|07)\d{8}$/;

        if (!phone.value.trim()) {
            showError(phone, 'Phone number is required');
            isValid = false;
        } else if (!phoneRegex.test(phone.value.replace(/\s/g, ''))) {
            showError(phone, 'Phone must start with 05, 06 or 07 and contain exactly 10 digits');
            isValid = false;
        }

        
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
        const confirmPassword = document.querySelector('input[name="password_confirm"]');
        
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
        
        // Validate Confirm Password
        if (!confirmPassword.value) {
            showError(confirmPassword, 'Please confirm your password');
            isValid = false;
        } else if (password.value !== confirmPassword.value) {
            showError(confirmPassword, 'Passwords do not match');
            isValid = false;
        }
        
        // Validate Terms and Conditions
        const terms = document.querySelector('input[name="terms"]');
        if (!terms.checked) {
            showError(terms, 'You must agree to the Terms and Conditions');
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
        
        // Insert error message after the input - handle checkboxes differently
        if (input.type === 'checkbox') {
            input.parentNode.parentNode.insertBefore(error, input.parentNode.nextSibling);
        } else {
            input.parentNode.insertBefore(error, input.nextSibling);
        }
        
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
    
    // Real-time validation for password confirmation
    // ✅ MOVED INSIDE DOMContentLoaded - NOW IT WORKS!
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    
    if (confirmPassword) {  // Safety check
        confirmPassword.addEventListener('input', function() {
            const existingError = this.nextSibling;
            
            if (password.value !== confirmPassword.value && confirmPassword.value) {
                if (!existingError || existingError.className !== 'error-message') {
                    showError(confirmPassword, 'Passwords do not match');
                }
            } else if (existingError && existingError.className === 'error-message' && 
                       existingError.textContent === 'Passwords do not match') {
                existingError.remove();
                this.style.borderColor = 'rgba(255, 255, 255, 0.6)';
                this.style.background = 'rgba(255, 255, 255, 0.15)';
            }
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