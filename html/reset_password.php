<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Reset Password - Monovent</title>
  <link rel="stylesheet" href="/Monovent/css/reset_password.css" />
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

      <!-- ===== Input Fields ===== -->
      <div class="form-inputs">
        <input 
          type="password" 
          name="newPassword" 
          class="input-field" 
          placeholder="New Password"
          
        />
        <input 
          type="password" 
          name="confirmPassword" 
          class="input-field" 
          placeholder="Confirm Password"
          
        />
      </div>

      <!-- ===== Submit Button ===== -->
      <button type="submit" class="btn-submit">Send Reset Email</button>

      <!-- ===== Sign In Redirect ===== -->
      <p class="redirect-text">
        Remember your password? <a href="/signin" class="signup-link">Sign In</a>
      </p>
    </form>
  </div>

  <script src="reset_password.js"></script>
</body>
</html>