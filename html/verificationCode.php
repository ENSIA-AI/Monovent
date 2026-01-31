<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Verification Code</title>
  <link rel="stylesheet" href="/Monovent/css/verificationCode.css" />
</head>
<body>
  <div class="container">
    <div class="verification-box">
      <h2>Verification Code</h2>
      <p>Check your email!</p>
      <p class="subtitle">Enter the 6-digit code sent to your email</p>
      
      <!-- REAL FORM SUBMISSION -->
      <form class="code-form" action="../verify_process.php" method="POST">
        <div class="code-inputs">
          <input type="text" class="code-box" name="digit1" maxlength="1" required>
          <input type="text" class="code-box" name="digit2" maxlength="1" required>
          <input type="text" class="code-box" name="digit3" maxlength="1" required>
          <input type="text" class="code-box" name="digit4" maxlength="1" required>
          <input type="text" class="code-box" name="digit5" maxlength="1" required>
          <input type="text" class="code-box" name="digit6" maxlength="1" required>
        </div>
        
        <button type="submit" class="btn-verify">Confirm verification</button>
      </form>
      
      <div class="resend-section">
        <p>Didn't receive the code?</p>
        <a href="#" class="resend-link">Resend Code (60s)</a>
      </div>
      
      <a href="/Monovent/html/signup.html" class="back-link">← Back to Sign Up</a>
    </div>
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
  
  <script src="/Monovent/js/movetonextinput.js"></script>
</body>
</html>