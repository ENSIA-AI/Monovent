<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>my account</title>
  <link rel="stylesheet" href="/Monovent/css/signin.css" />
</head>
<body>
  <!-- ===== Main Container ===== -->
  <div class="page-container">
    
    <!-- ===== Login Form Box ===== -->
    <form id="loginForm"   action="../signin_process.php"
  method="POST" class="login-form">
      
      <!-- ===== Header Section ===== -->
      <div class="form-header">
        <h3 class="form-title">Welcome</h3>
      </div>

      <!-- ===== Input Fields Section ===== -->
      <div class="form-inputs">
        <input type="text" name="email" class="input-field" placeholder="E-mail"/>
        <input type="password" name="password" class="input-field" placeholder="Password"  />
      </div>

      <!-- ===== Remember Me & Forgot Password ===== -->
      <div class="form-options">
        <label class="remember-me">
          <input type="checkbox" name="remember"  />
          Remember me
        </label>
        <a href="/Monovent/html/forgetpassword.html" class="forgot-password">Forgot password?</a>
      </div>

      <!-- ===== Submit Button ===== -->
      <button type="submit" class="btn-submit">Login</button>

      <!-- ===== Divider (Or) ===== -->
      <div class="divider">
        <span class="divider-text">Or</span>
      </div>

      <!-- ===== Social Login (Google) ===== -->
      <div class="social-login">
        <img src="/Monovent/img/icons8-google-48.png" alt="Login with Google" id="googleLogin" />
      </div>

      <!-- ===== Sign Up Redirect ===== -->
      <p class="redirect-text">
        Don't have an account? <a href="/Monovent/html/signup.php" class="signup-link">Sign up</a>
      </p>

    </form>
  </div> <!-- Close page-container here -->

  <!-- ===== Tech-themed decorative animations ===== -->
  <!-- MOVE THIS OUTSIDE the page-container -->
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
<script src="../js/signin.js"></script>
</body>
</html>