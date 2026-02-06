
<?php session_start(); ?><!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Create Account</title>
  <link rel="stylesheet" href="/Monovent/css/signup.css" />
</head>
<body>
  <?php
if (!empty($_SESSION['errors'])) {
    echo '<div style="background:#ffe5e5; color:#900; padding:10px; margin-bottom:15px; border-radius:5px;">';
    foreach ($_SESSION['errors'] as $error) {
        echo "<p>• $error</p>";
    }
    echo '</div>';
    unset($_SESSION['errors']);
}
?>

  <div class="container">
    <form id="loginForm" class="form-box" action="/Monovent/signup_process.php" method="POST">
      <h2>Create account</h2>
      <input type="text" name="fullname" placeholder="Full name" id="fullname"  />

      <div class="date-input">
        <input type="date" name="date_of_birth" placeholder="Date of birth"  />
        <span class="calendar-icon"></span>
      </div>

      <input type="tel" name="phone" placeholder="Phone number" id="phone"  />
      <input type="email" name="email" placeholder="E-mail" id="email"  />
      <input type="text" name="university" placeholder="University" />
      <input type="text" name="qualifications" placeholder="Qualification" />
      
      <div class="password-group">
        <input type="password" name="password" placeholder="Password" id="password"  />
        <input type="password" name="password_confirm" placeholder="Confirm password"id="confirmPassword"  />
      </div>

      <label class="checkbox-label">
        <input type="checkbox" name="terms"  />
        I agree to the 
        <a href="/Monovent/html/termsAndConditions.html" target="_blank">Terms and Conditions</a> and 
        <a href="/Monovent/html/privacyPolicy.html" target="_blank">Privacy policy</a>
      </label>

      <button type="submit" class="submit-btn" >Create account</button>

      <p class="login-text">
        Already have an account? <a href="/Monovent/html/signin.html">Sign in</a>
      </p>
    </form>
  </div>
   <!-- Tech-themed decorative animations for the right side -->
    <div class="decoration">
        <!-- Floating circles -->
        <div class="shape circle-1 float-animation"></div>
        <div class="shape circle-2 float-animation delay-1"></div>
        <div class="shape circle-3 float-animation delay-2"></div>
        
        <!-- Tech cards with icons and text -->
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
        
        <!-- Miniature icons -->
        <div class="mini-icon icon-1 rotate-animation">🔍</div>
        <div class="mini-icon icon-2 bounce-animation">💡</div>
        <div class="mini-icon icon-3 pulse-animation">📱</div>
        <div class="mini-icon icon-4 float-animation">🌐</div>
        
        <!-- Floating text bubbles -->
        <div class="text-bubble bubble-1 fade-animation">Coding</div>
        <div class="text-bubble bubble-2 fade-animation delay-1">Science</div>
        <div class="text-bubble bubble-3 fade-animation delay-2">Future</div>
    </div>
    <!-- <script src="/Monovent/js/signup.js"></script> -->
</body>
</html>
