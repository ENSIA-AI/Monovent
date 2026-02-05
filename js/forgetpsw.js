// forgetpsw.js

document.addEventListener('DOMContentLoaded', function() {
    const continueBtn = document.getElementById('continueBtn');
    const forgotForm = document.getElementById('forgotForm1');
    const emailInput = document.querySelector('input[name="email"]');

    continueBtn.addEventListener('click', function(e) {
        e.preventDefault();

        // Get email value
        const email = emailInput.value.trim();

        // Validate email
        if (!email) {
            alert('Please enter your email address');
            return;
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }

        // If validation passes, redirect to reset_password page
        // You can also pass email as parameter if needed
        window.location.href = '/Monovent/html/reset_password.html?email=' + encodeURIComponent(email);
    });

    // Optional: Allow pressing Enter key to submit
    emailInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            continueBtn.click();
        }
    });
});