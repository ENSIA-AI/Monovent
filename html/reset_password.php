<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link rel="stylesheet" href="/Monovent/css/reset_password.css" />
  <title>Reset Password - Monovent</title>
</head>
<body>
  <!-- ===== Decorative Background Elements ===== -->
  <div class="decoration">
    <!-- Floating circles -->
    <div class="shape circle-1 float-animation"></div>
    <div class="shape circle-2 float-animation delay-1"></div>
    <div class="shape circle-3 float-animation delay-2"></div>
    
    <!-- Tech cards -->
    <div class="tech-card card-1 float-animation">
      <span class="tech-icon">💻</span>
      <div class="tech-text">Tech Event</div>
    </div>
    
    <div class="tech-card card-2 bounce-animation">
      <span class="tech-icon">🚀</span>
      <div class="tech-text">Innovation</div>
    </div>
    
    <div class="tech-card card-3 pulse-animation">
      <span class="tech-icon">🔬</span>
      <div class="tech-text">DNA Lab</div>
    </div>
    
    <div class="tech-card card-4 float-animation delay-1">
      <span class="tech-icon">⚡</span>
      <div class="tech-text">Dev Summit</div>
    </div>
    
    <!-- Mini icons -->
    <div class="mini-icon icon-1 rotate-animation">🔍</div>
    <div class="mini-icon icon-2 bounce-animation">💡</div>
    <div class="mini-icon icon-3 pulse-animation">📱</div>
    <div class="mini-icon icon-4 float-animation">🌐</div>
  </div>

  <!-- ===== Main Container ===== -->
  <div class="page-container">
    <!-- ===== Reset Password Form ===== -->
    <form id="resetPasswordForm" class="resetPassword-form" method="POST" action="reset_password_process.php">
      
      <!-- ===== Header Section ===== -->
      <div class="form-header">
        <h3 class="form-title">Reset Password</h3>
      </div>

      <!-- ===== Messages ===== -->
      <div class="error-message" id="errorMessage"></div>
      <div class="success-message" id="successMessage"></div>

      <!-- ===== Input Fields ===== -->
      <div class="form-inputs">
        <input 
          type="email"
          name="email" 
          class="input-field" 
          placeholder="Email Address"
          required
        />
        <input 
          type="password" 
          name="newPassword" 
          class="input-field" 
          placeholder="New Password"
          required
        />
        <input 
          type="password" 
          name="confirmPassword" 
          class="input-field" 
          placeholder="Confirm Password"
          required
        />
      </div>

      <!-- ===== Submit Button ===== -->
      <button type="submit" class="btn-submit">Reset Password</button>

      <!-- ===== Sign In Redirect ===== -->
      <p class="redirect-text">
        Remember your password? <a href="/Monovent/html/signin.html">Sign In</a>
      </p>
    </form>
  </div>

  <script>
    document.addEventListener('DOMContentLoaded', function() {
        const form = document.getElementById('resetPasswordForm');
        const errorMsg = document.getElementById('errorMessage');
        const successMsg = document.getElementById('successMessage');
        const newPasswordInput = document.querySelector('input[name="newPassword"]');
        const confirmPasswordInput = document.querySelector('input[name="confirmPassword"]');
        const emailInput = document.querySelector('input[name="email"]');

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Clear previous messages
            errorMsg.classList.remove('show');
            successMsg.classList.remove('show');

            const email = emailInput.value.trim();
            const newPassword = newPasswordInput.value.trim();
            const confirmPassword = confirmPasswordInput.value.trim();

            // Validate email
            if (!email) {
                showError('Please enter your email address');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showError('Please enter a valid email address');
                return;
            }

            // Validate password
            if (!newPassword) {
                showError('Please enter a new password');
                return;
            }

            if (newPassword.length < 8) {
                showError('Password must be at least 8 characters long');
                return;
            }

            if (!confirmPassword) {
                showError('Please confirm your password');
                return;
            }

            if (newPassword !== confirmPassword) {
                showError('Passwords do not match');
                confirmPasswordInput.value = '';
                return;
            }

            // If validation passes, submit form
            form.submit();
        });

        function showError(message) {
            errorMsg.textContent = message;
            errorMsg.classList.add('show');
            window.scrollTo(0, 0);
        }
    });
  </script>
</body>
</html>