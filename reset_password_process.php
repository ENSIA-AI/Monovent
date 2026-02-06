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
    die("Error: Could not find db.php file. Checked paths: " . implode(", ", $dbPaths));
}

// Initialize errors array
$errors = [];

// Get POST values
$email = isset($_POST['email']) ? trim($_POST['email']) : '';
$newPassword = $_POST['newPassword'] ?? '';
$confirmPassword = $_POST['confirmPassword'] ?? '';

// Validate email
if (!$email) {
    $errors[] = "Email address is missing. Please start over.";
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = "Invalid email address.";
}

// Validate passwords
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

// If there are validation errors, redirect back
if (!empty($errors)) {
    $_SESSION['errors'] = $errors;
    header("Location: /Monovent/html/reset_password.php?email=" . urlencode($email));
    exit;
}

// Process password reset
try {
    // Check if user exists
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        $_SESSION['errors'] = ["User with this email address not found."];
        header("Location: /Monovent/html/reset_password.php");
        exit;
    }

    // Hash the new password
    $hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);

    // Update password in database
    $updateStmt = $pdo->prepare("UPDATE users SET password = ? WHERE email = ?");
    if ($updateStmt->execute([$hashedPassword, $email])) {
        $_SESSION['success'] = "Password reset successfully!";
        // Redirect to signin page
        header("Location: /Monovent/html/signin.php");
        exit;
    } else {
        $_SESSION['errors'] = ["Failed to reset password. Please try again."];
        header("Location: /Monovent/html/reset_password.php?email=" . urlencode($email));
        exit;
    }
} catch (Exception $e) {
    $_SESSION['errors'] = ["An error occurred: " . $e->getMessage()];
    header("Location: /Monovent/html/reset_password.php?email=" . urlencode($email));
    exit;
}
?>