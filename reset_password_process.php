<?php
// /Monovent/php/reset_password.php
require_once "../config/db.php"; 

$errors = [];

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: /Monovent/html/reset_password.html");
    exit;
}

function clean($v) {
    return trim($v);
}

$newPassword = clean($_POST["newPassword"] ?? "");
$confirmPassword = clean($_POST["confirmPassword"] ?? "");

/* ===== VALIDATION ===== */
if (empty($newPassword)) {
    $errors[] = "New password is required";
} elseif (strlen($newPassword) < 8) {
    $errors[] = "Password must be at least 8 characters long";
} elseif (
    !preg_match("/[a-z]/", $newPassword) ||
    !preg_match("/[A-Z]/", $newPassword) ||
    !preg_match("/[0-9]/", $newPassword)
) {
    $errors[] = "Password must contain uppercase, lowercase and a number";
}

if (empty($confirmPassword)) {
    $errors[] = "Please confirm your password";
} elseif ($newPassword !== $confirmPassword) {
    $errors[] = "Passwords do not match";
}

/* ===== IF ERRORS ===== */
if (!empty($errors)) {
    echo "<h3>Password Reset Error</h3>";
    foreach ($errors as $e) {
        echo "<p style='color:red'>$e</p>";
    }
    echo "<a href='/Monovent/html/reset_password.html'>Go back</a>";
    exit;
}

/* ===== SUCCESS (example) ===== */

// $hashed = password_hash($newPassword, PASSWORD_DEFAULT);
// UPDATE users SET password=? WHERE reset_token=?

header("Location: /Monovent/html/verificationCode.html");
exit;
