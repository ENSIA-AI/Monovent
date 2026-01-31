document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loginForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent form submission
        
        // Clear previous errors
        clearErrors();
        
        // Validate all fields
        const isValid = validateForm();
        
        if (isValid) {
            // If form is valid, submit the form
            form.submit();
        }
    });
    
    function validateForm() {
        let isValid = true;
        
        // Validate Full Name
        const fullname = document.querySelector('input[name="fullname"]');
        if (!fullname.value.trim()) {
            showError(fullname, 'Full name is required');
            isValid = false;
        }
        
        // Validate Date of Birth
        const dateOfBirth = document.querySelector('input[name="date_of_birth"]');
        if (!dateOfBirth.value) {
            showError(dateOfBirth, 'Date of birth is required');
            isValid = false;
        }
        
        // Validate Phone
        const phone = document.querySelector('input[name="phone"]');
        const phoneRegex = /^[0-9]{10,15}$/;
        if (!phone.value.trim()) {
            showError(phone, 'Phone number is required');
            isValid = false;
        } else if (!phoneRegex.test(phone.value)) {
            showError(phone, 'Please enter a valid phone number (10-15 digits)');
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
        
        // Validate University
        const university = document.querySelector('input[name="university"]');
        if (!university.value.trim()) {
            showError(university, 'University is required');
            isValid = false;
        }
        
        // Validate Qualifications
        const qualifications = document.querySelector('input[name="qualifications"]');
        if (!qualifications.value.trim()) {
            showError(qualifications, 'Qualifications are required');
            isValid = false;
        }
        
        // Validate Skills
        const skills = document.querySelector('input[name="skills"]');
        if (!skills.value.trim()) {
            showError(skills, 'Skills are required');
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
        
        // Validate Confirm Password
        const confirmPassword = document.querySelector('input[name="password_confirm"]');
        if (!confirmPassword.value) {
            showError(confirmPassword, 'Please confirm your password');
            isValid = false;
        } else if (confirmPassword.value !== password.value) {
            showError(confirmPassword, 'Passwords do not match');
            isValid = false;
        }
        
        // Validate Terms and Conditions
        const terms = document.querySelector('input[name="terms"]');
        if (!terms.checked) {
            const termsLabel = document.querySelector('.checkbox-label');
            showError(terms, 'You must agree to the Terms and Conditions and Privacy Policy', termsLabel);
            isValid = false;
        }
        
        return isValid;
    }
    
    function showError(input, message, customElement = null) {
        // Create error element
        const error = document.createElement('div');
        error.className = 'error-message';
        error.textContent = message;
        
        // Style the error message
        error.style.cssText = `
            color: #ff6b6b;
            font-size: 0.85rem;
            margin-top: 5px;
            margin-bottom: 10px;
            padding: 6px 10px;
            background: rgba(255, 107, 107, 0.1);
            border-radius: 4px;
            border-left: 3px solid #ff6b6b;
            animation: fadeIn 0.3s ease-in-out;
        `;
        
        // Determine where to insert the error
        const insertAfterElement = customElement || input;
        
        // Add error styling to input (if it's an input)
        if (input.tagName === 'INPUT') {
            input.style.borderColor = '#ff6b6b';
            input.style.background = 'rgba(255, 107, 107, 0.1)';
        }
        
        // Insert error message after the element
        insertAfterElement.parentNode.insertBefore(error, insertAfterElement.nextSibling);
        
        // Add event listener to remove error when user starts typing (for inputs)
        if (input.tagName === 'INPUT') {
            input.addEventListener('input', function() {
                const nextSibling = this.nextSibling;
                if (nextSibling && nextSibling.className === 'error-message') {
                    nextSibling.remove();
                    this.style.borderColor = '';
                    this.style.background = '';
                }
            });
        }
        
        // For checkbox, remove error when checked
        if (input.name === 'terms') {
            input.addEventListener('change', function() {
                const nextSibling = this.parentNode.nextSibling;
                if (nextSibling && nextSibling.className === 'error-message') {
                    nextSibling.remove();
                }
            });
        }
    }
    
    function clearErrors() {
        // Remove all error messages
        const errors = document.querySelectorAll('.error-message');
        errors.forEach(error => error.remove());
        
        // Reset input styling
        const inputs = document.querySelectorAll('input');
        inputs.forEach(input => {
            input.style.borderColor = '';
            input.style.background = '';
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

// Google Login Popup (optional feature)
// try {
//     document.getElementById("googleLogin").addEventListener("click", () => {
//         const popup = document.createElement("div");
//         popup.id = "google-popup";
//         popup.style = `
//             position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
//             background:white; padding:20px; border-radius:8px;
//             width:250px; text-align:center; box-shadow:0 0 10px rgba(0,0,0,0.3);
//             z-index: 1000;
//         `;

//         popup.innerHTML = `
//             <h3>Sign in with Google</h3>
//             <div id="g-account" style="padding:10px; border:1px solid #ddd; margin:20px 0; cursor:pointer;">
//                 zahra@gmail.com
//             </div>
//             <button id="g-cancel" style="padding:8px 16px; background:#f0f0f0; border:none; border-radius:4px; cursor:pointer;">Cancel</button>
//         `;

//         document.body.appendChild(popup);

//         // Login click
//         document.getElementById("g-account").onclick = () => {
//             popup.remove();
//             document.querySelector(".form-box").innerHTML =
//                 "<p style='color:green;text-align:center;font-size:1.2em;margin-top:50px;'>✓ Login Successful!</p>";
//         };

//         // Cancel click
//         document.getElementById("g-cancel").onclick = () => popup.remove();
//     });
// } catch (e) {
//     // Google login button doesn't exist, that's okay
//     console.log('Google login button not found - skipping');
// }