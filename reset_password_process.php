<?php
session_start();

// Try multiple possible paths for db.php
$dbPaths = [
    "config/db.php",
    "../config/db.php",
    __DIR__ . "/config/db.php",
    __DIR__ . "/../config/db.php",
];

$dbFound = false;
foreach ($dbPaths as $path) {
    if (file_exists($path)) {
        require_once $path;
        $dbFound = true;
        break;
    }
}

if (!$dbFound) {
    $_SESSION['errors'] = ["Error: Could not find database configuration file."];
    header("Location: /Monovent/html/reset_password.php");
    exit;
}

// Initialize errors array
$errors = [];

// Get POST values and sanitize
$email = isset($_POST['email']) ? trim($_POST['email']) : '';
$newPassword = $_POST['newPassword'] ?? '';
$confirmPassword = $_POST['confirmPassword'] ?? '';

// ===== VALIDATION =====

// Validate email
if (!$email) {
    $errors[] = "Email address is required.";
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = "Please enter a valid email address.";
}

// Validate new password
if (!$newPassword) {
    $errors[] = "New password is required.";
} elseif (strlen($newPassword) < 6) {
    $errors[] = "Password must be at least 6 characters long.";
}

// Validate confirm password
if (!$confirmPassword) {
    $errors[] = "Please confirm your password.";
}

// Check if passwords match
if ($newPassword && $confirmPassword && $newPassword !== $confirmPassword) {
    $errors[] = "Passwords do not match.";
}

// If there are validation errors, redirect back with errors
if (!empty($errors)) {
    $_SESSION['errors'] = $errors;
    header("Location: /Monovent/html/reset_password.php");
    exit;
}

// ===== PROCESS PASSWORD RESET =====

try {
    // Check if user with this email exists
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        $_SESSION['errors'] = ["No user account found with this email address."];
        header("Location: /Monovent/html/reset_password.php");
        exit;
    }

    // Hash the new password using PASSWORD_DEFAULT (bcrypt)
    $hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);

    // Update password in database
    $updateStmt = $pdo->prepare("UPDATE users SET password_hash = ? WHERE email = ?");
    $updateSuccess = $updateStmt->execute([$hashedPassword, $email]);

    if ($updateSuccess) {
        // Password updated successfully
        $_SESSION['success'] = "Password reset successfully! Please sign in with your new password.";
        // Redirect to signin page
        header("Location: /Monovent/html/signin.php");
        exit;
    } else {
        $_SESSION['errors'] = ["Failed to update password. Please try again."];
        header("Location: /Monovent/html/reset_password.php");
        exit;
    }

} catch (PDOException $e) {
    // Database error
    $_SESSION['errors'] = ["Database error: " . $e->getMessage()];
    header("Location: /Monovent/html/reset_password.php");
    exit;
} catch (Exception $e) {
    // General error
    $_SESSION['errors'] = ["An error occurred: " . $e->getMessage()];
    header("Location: /Monovent/html/reset_password.php");
    exit;
}
?>