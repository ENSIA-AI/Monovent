<?php
ob_start(); // Start output buffering
session_start();
require_once "../config/db.php";

$errors = [];
$success = false;

// Get email from POST (passed from form)
$email = isset($_POST['email']) ? trim($_POST['email']) : '';

// Get passwords from form
$newPassword = $_POST['newPassword'] ?? '';
$confirmPassword = $_POST['confirmPassword'] ?? '';

// Validate inputs
if (!$email) {
    $_SESSION['errors'] = ["Email address is missing. Please start over."];
    header("Location: ../html/reset_password.php");
    exit;
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $_SESSION['errors'] = ["Invalid email address."];
    header("Location: ../html/reset_password.php");
    exit;
}

if (!$newPassword) {
    $_SESSION['errors'] = ["New password is required."];
    header("Location: ../html/reset_password.php?email=" . urlencode($email));
    exit;
} elseif (strlen($newPassword) < 8) {
    $_SESSION['errors'] = ["Password must be at least 8 characters long."];
    header("Location: ../html/reset_password.php?email=" . urlencode($email));
    exit;
}

if (!$confirmPassword) {
    $_SESSION['errors'] = ["Please confirm your password."];
    header("Location: ../html/reset_password.php?email=" . urlencode($email));
    exit;
}

if ($newPassword !== $confirmPassword) {
    $_SESSION['errors'] = ["Passwords do not match."];
    header("Location: ../html/reset_password.php?email=" . urlencode($email));
    exit;
}

// If no validation errors
if (empty($errors)) {
    try {
        // Check if user exists
        $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if (!$user) {
            $_SESSION['errors'] = ["User with this email address not found."];
            header("Location: ../html/reset_password.php");
            exit;
        } else {
            // Hash the new password
            $hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);
            
            // Update password in database - using 'password' column (not 'password_hash')
            $updateStmt = $pdo->prepare("UPDATE users SET password = ? WHERE email = ?");
            if ($updateStmt->execute([$hashedPassword, $email])) {
                $_SESSION['success'] = "Password reset successfully!";
                unset($_SESSION['reset_email']);
                
                // Redirect to signin page
                header("Location: ../html/signin.html");
                exit;
            } else {
                $_SESSION['errors'] = ["Failed to reset password. Please try again."];
                header("Location: ../html/reset_password.php?email=" . urlencode($email));
                exit;
            }
        }
    } catch (Exception $e) {
        $_SESSION['errors'] = ["An error occurred. Please try again later."];
        header("Location: ../html/reset_password.php?email=" . urlencode($email));
        exit;
    }
}

ob_end_flush(); // Flush output buffer
?>