<?php
// reset_password.php
require_once "../config/db.php";

$errors = [];
$success = false;

// Handle POST request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get form inputs
    $email = trim($_POST['email'] ?? '');
    $newPassword = $_POST['newPassword'] ?? '';
    $confirmPassword = $_POST['confirmPassword'] ?? '';

    // Validate inputs
    if (!$email) {
        $errors[] = "Email address is required.";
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
                    // Redirect to index after 2 seconds
                    header("Refresh: 2; url=/Monovent/index.php");
                } else {
                    $errors[] = "Failed to reset password. Please try again.";
                }
            }
        } catch (Exception $e) {
            $errors[] = "An error occurred: " . $e->getMessage();
        }
    }
}

// Return JSON response for AJAX or redirect back on error
if (!empty($errors)) {
    // If form was submitted via normal POST, redirect back with error
    $_SESSION['errors'] = $errors;
    header("Location: reset_password.html");
    exit;
}

if ($success) {
    // Password successfully reset, redirect to index
    $_SESSION['success'] = "Password reset successfully!";
    header("Location: /Monovent/index.php");
    exit;
}
?>