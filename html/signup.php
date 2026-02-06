<?php session_start(); ?>

<?php
// جمع الأخطاء والقيم القديمة
$errors = $_SESSION['errors'] ?? [];
$old    = $_SESSION['old'] ?? [];
unset($_SESSION['errors'], $_SESSION['old']);
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Create Account</title>
  <link rel="stylesheet" href="/Monovent/css/signup.css" />
</head>
<body>

<div class="container">
  <form id="loginForm" class="form-box" action="/Monovent/signup_process.php" method="POST">
    <h2>Create account</h2>

    <!-- Full name -->
    <input type="text" name="fullname" placeholder="Full name" id="fullname"
           value="<?= htmlspecialchars($old['fullname'] ?? '') ?>" />
    <?php if(isset($errors['fullname'])): ?>
        <div class="error-message" style="color:red; font-size:13px; margin-top:3px;">
            <?= $errors['fullname'] ?>
        </div>
    <?php endif; ?>

    <!-- Date of birth -->
    <div class="date-input">
      <input type="date" name="date_of_birth" placeholder="Date of birth"
             value="<?= htmlspecialchars($old['date_of_birth'] ?? '') ?>" />
      <span class="calendar-icon"></span>
      <?php if(isset($errors['date_of_birth'])): ?>
          <div class="error-message" style="color:red; font-size:13px; margin-top:3px;">
              <?= $errors['date_of_birth'] ?>
          </div>
      <?php endif; ?>
    </div>

    <!-- Phone -->
    <input type="tel" name="phone" placeholder="Phone number" id="phone"
           value="<?= htmlspecialchars($old['phone'] ?? '') ?>" />
    <?php if(isset($errors['phone'])): ?>
        <div class="error-message" style="color:red; font-size:13px; margin-top:3px;">
            <?= $errors['phone'] ?>
        </div>
    <?php endif; ?>

    <!-- Email -->
    <input type="email" name="email" placeholder="E-mail" id="email"
           value="<?= htmlspecialchars($old['email'] ?? '') ?>" />
    <?php if(isset($errors['email'])): ?>
        <div class="error-message" style="color:red; font-size:13px; margin-top:3px;">
            <?= $errors['email'] ?>
        </div>
    <?php endif; ?>

    <!-- University -->
    <input type="text" name="university" placeholder="University" id="university"
           value="<?= htmlspecialchars($old['university'] ?? '') ?>" />

    <!-- Qualifications -->
    <input type="text" name="qualifications" placeholder="Qualification" id="qualification"
           value="<?= htmlspecialchars($old['qualifications'] ?? '') ?>" />

    <!-- Password -->
    <div class="password-group">
      <input type="password" name="password" placeholder="Password" id="password"  />
      <?php if(isset($errors['password'])): ?>
          <div class="error-message" style="color:red; font-size:13px; margin-top:3px;">
              <?= $errors['password'] ?>
          </div>
      <?php endif; ?>
      <input type="password" name="password_confirm" placeholder="Confirm password" id="confirmPassword"  />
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

<!-- Decorations (unchanged) -->
<div class="decoration">
  <div class="shape circle-1 float-animation"></div>
  <div class="shape circle-2 float-animation delay-1"></div>
  <div class="shape circle-3 float-animation delay-2"></div>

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

  <div class="mini-icon icon-1 rotate-animation">🔍</div>
  <div class="mini-icon icon-2 bounce-animation">💡</div>
  <div class="mini-icon icon-3 pulse-animation">📱</div>
  <div class="mini-icon icon-4 float-animation">🌐</div>

  <div class="text-bubble bubble-1 fade-animation">Coding</div>
  <div class="text-bubble bubble-2 fade-animation delay-1">Science</div>
  <div class="text-bubble bubble-3 fade-animation delay-2">Future</div>
</div>

</body>
</html>
