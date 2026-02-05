<?php
ob_start(); // Start output buffering to prevent header issues
session_start();
require_once "config/db.php";

$errors = [];
$success = false;

// Check if email is provided
if (!isset($_POST['email']) || empty($_POST['email'])) {
    $_SESSION['errors'] = ["Invalid reset link. Please try again."];
    header("Location: reset_password.php");
    exit;
}

$email = $_POST['email'];
$newPassword = $_POST['newPassword'] ?? '';
$confirmPassword = $_POST['confirmPassword'] ?? '';

// Validate passwords
if (empty($newPassword) || empty($confirmPassword)) {
    $_SESSION['errors'] = ["All fields are required."];
    header("Location: reset_password.php?email=" . urlencode($email));
    exit;
}

if (strlen($newPassword) < 8) {
    $_SESSION['errors'] = ["Password must be at least 8 characters long."];
    header("Location: reset_password.php?email=" . urlencode($email));
    exit;
}

if ($newPassword !== $confirmPassword) {
    $_SESSION['errors'] = ["Passwords do not match."];
    header("Location: reset_password.php?email=" . urlencode($email));
    exit;
}

try {
    // Check if user exists
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    
    if (!$user) {
        $_SESSION['errors'] = ["User not found."];
        header("Location: reset_password.php");
        exit;
    }
    
    // Hash the new password
    $hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);
    
    // Update password in database
    $stmt = $pdo->prepare("UPDATE users SET password = ? WHERE email = ?");
    $stmt->execute([$hashedPassword, $email]);
    
    // Success message
    $_SESSION['success'] = "Password reset successfully! You can now sign in.";
    header("Location: /Monovent/html/signin.html");
    exit;
    
} catch (PDOException $e) {
    $_SESSION['errors'] = ["An error occurred. Please try again later."];
    header("Location: reset_password.php?email=" . urlencode($email));
    exit;
}

ob_end_flush(); // Flush output buffer
?>