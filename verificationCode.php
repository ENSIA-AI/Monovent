<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Verification Code</title>
  <link rel="stylesheet" href="/Monovent/css/verificationCode.css" />
</head>
<body>
  <div class="container">
    <h1 class="title">Verification code</h1>
    <p class="subtitle">Check your email!</p>
    <p class="instruction">Enter the 6-digit code sent to your email</p>

    <form class="code-form" action="verify_process.php" method="POST">
      <div class="code-inputs">
        <input type="text" maxlength="1" class="code-box" name="digit1"  />
        <input type="text" maxlength="1" class="code-box"  name="digit2" />
        <input type="text" maxlength="1" class="code-box" name="digit3" />
        <input type="text" maxlength="1" class="code-box" name="digit4" />
        <input type="text" maxlength="1" class="code-box"  name="digit5" />
        <input type="text" maxlength="1" class="code-box"   name="digit6" />
      </div>

      <button type="submit" class="btn-verify">Confirm verification</button>

      <p class="resend-text">
        Didn’t receive the code?
        <a href="#" class="resend-link">Resend Code</a>
      </p>

      <a href="/Monovent/html/signup.html" class="redirect-text">← Back to Sign Up</a>
    </form>
  </div>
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

  <script src="/Monovent/js/movetonextinput.js">
    
  </script>
</body>
</html>
