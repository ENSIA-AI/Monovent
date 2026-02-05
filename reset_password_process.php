<?php
// reset_password_process.php
session_start();
require_once "../config/db.php";

$errors = [];
$success = false;

// Handle POST request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get email from URL parameter (passed from forgot password page)
    $email = isset($_GET['email']) ? trim($_GET['email']) : '';
    
    // If no email in URL, check session or POST
    if (!$email && isset($_SESSION['reset_email'])) {
        $email = $_SESSION['reset_email'];
    }
    
    // Get passwords from form
    $newPassword = $_POST['newPassword'] ?? '';
    $confirmPassword = $_POST['confirmPassword'] ?? '';

    // Validate inputs
    if (!$email) {
        $errors[] = "Email address is missing. Please start over.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Invalid email address.";
    }

    if (!$newPassword) {
        $errors[] = "New password is required.";
    } elseif (strlen($newPassword) < 8) {
        $errors[] = "Password must be at least 8 characters long.";
    }

    if (!$confirmPassword) {
        $errors[] = "Please confirm your password.";
    }

    if ($newPassword !== $confirmPassword) {
        $errors[] = "Passwords do not match.";
    }

    // If no validation errors
    if (empty($errors)) {
        try {
            // Check if user exists
            $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
            $stmt->execute([$email]);
            $user = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$user) {
                $errors[] = "User with this email address not found.";
            } else {
                // Hash the new password
                $hashedPassword = password_hash($newPassword, PASSWORD_BCRYPT);

                // Update password in database
                $updateStmt = $pdo->prepare("UPDATE users SET password_hash = ? WHERE email = ?");
                
                if ($updateStmt->execute([$hashedPassword, $email])) {
                    $success = true;
                    $_SESSION['success'] = "Password reset successfully!";
                    unset($_SESSION['reset_email']); // Clear the email from session
                    // Redirect to index
                    header("Location:  ../Monovent/index.php");
                    exit;
                } else {
                    $errors[] = "Failed to reset password. Please try again.";
                }
            }
        } catch (Exception $e) {
            $errors[] = "An error occurred: " . $e->getMessage();
        }
    }
}

// If there are errors, redirect back with error message
if (!empty($errors)) {
    $_SESSION['errors'] = $errors;
    header("Location: reset_password.php");
    exit;
}

// If success, redirect to index
if ($success) {
    header("Location: ../Monovent/index.php");
    exit;
}

// Fallback - should not reach here
header("Location: reset_password.php");
exit;
?>