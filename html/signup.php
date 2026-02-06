<?php
session_start();

/* get errors + old values from session */
$errors = $_SESSION['errors'] ?? [];
$old    = $_SESSION['old'] ?? [];

/* clear session after reading */
unset($_SESSION['errors'], $_SESSION['old']);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Sign up</title>
    <style>
        body { font-family: Arial; }
        .form-group { margin-bottom: 15px; }
        .error { color: red; font-size: 13px; margin-top: 3px; }
        input { width: 300px; padding: 8px; }
    </style>
</head>
<body>

<h2>Create account</h2>

<form method="POST" action="/Monovent/signup_process.php">

    <!-- Full name -->
    <div class="form-group">
        <input type="text" name="fullname" placeholder="Full name"
               value="<?= htmlspecialchars($old['fullname'] ?? '') ?>">
        <?php if (isset($errors['fullname'])): ?>
            <div class="error"><?= $errors['fullname'] ?></div>
        <?php endif; ?>
    </div>

    <!-- Email -->
    <div class="form-group">
        <input type="email" name="email" placeholder="Email"
               value="<?= htmlspecialchars($old['email'] ?? '') ?>">
        <?php if (isset($errors['email'])): ?>
            <div class="error"><?= $errors['email'] ?></div>
        <?php endif; ?>
    </div>

    <!-- Password -->
    <div class="form-group">
        <input type="password" name="password" placeholder="Password">
        <?php if (isset($errors['password'])): ?>
            <div class="error"><?= $errors['password'] ?></div>
        <?php endif; ?>
    </div>

    <!-- Phone -->
    <div class="form-group">
        <input type="text" name="phone" placeholder="Phone (05/06/07...)"
               value="<?= htmlspecialchars($old['phone'] ?? '') ?>">
        <?php if (isset($errors['phone'])): ?>
            <div class="error"><?= $errors['phone'] ?></div>
        <?php endif; ?>
    </div>

    <!-- Date of birth -->
    <div class="form-group">
        <input type="date" name="date_of_birth"
               value="<?= htmlspecialchars($old['date_of_birth'] ?? '') ?>">
        <?php if (isset($errors['date_of_birth'])): ?>
            <div class="error"><?= $errors['date_of_birth'] ?></div>
        <?php endif; ?>
    </div>

    <button type="submit">Sign up</button>
</form>

</body>
</html>
