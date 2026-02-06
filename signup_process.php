<?php
session_start();
require_once __DIR__ . '/config/db.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    $errors = [];

    // تنظيف الإدخال
    function clean($value) {
        return trim(htmlspecialchars($value));
    }

    // =======================
    // Get & clean inputs
    // =======================
    $full_name = clean($_POST['fullname'] ?? '');
    $email = clean($_POST['email'] ?? '');
    $phone = clean($_POST['phone'] ?? '');
    $university = clean($_POST['university'] ?? '');
    $qualifications = clean($_POST['qualifications'] ?? '');
    $date_of_birth = $_POST['date_of_birth'] ?? '';
    $raw_password = $_POST['password'] ?? '';

    // =======================
    // Validation
    // =======================

    // Full name
    if (empty($full_name)) {
        $errors[] = "Full name is required";
    } elseif (strlen($full_name) < 3) {
        $errors[] = "Full name must be at least 3 characters";
    }

    // Email
    if (empty($email)) {
        $errors[] = "Email is required";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Invalid email format";
    }

    // Password
    if (empty($raw_password)) {
        $errors[] = "Password is required";
    } elseif (strlen($raw_password) < 6) {
        $errors[] = "Password must be at least 6 characters";
    }

    // Phone (starts with 05/06/07 and 10 digits)
    if (empty($phone)) {
        $errors[] = "Phone number is required";
    } elseif (!preg_match('/^(05|06|07)[0-9]{8}$/', $phone)) {
        $errors[] = "Phone number must start with 05, 06, or 07 and contain exactly 10 digits";
    }

    // Age > 13
    if (empty($date_of_birth)) {
        $errors[] = "Date of birth is required";
    } else {
        $birthDate = new DateTime($date_of_birth);
        $today = new DateTime();
        $age = $today->diff($birthDate)->y;

        if ($age < 13) {
            $errors[] = "You must be older than 13 years";
        }
    }

    // =======================
    // If errors → redirect
    // =======================
    if (!empty($errors)) {
        $_SESSION['errors'] = $errors;
        header("Location: " . ($_SERVER['HTTP_REFERER'] ?? '/Monovent/signup_process.php'));
        exit();
    }

    // =======================
    // Check if email exists
    // =======================
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);

    if ($stmt->rowCount() > 0) {
        $_SESSION['errors'] = ["This email is already registered"];
        header("Location: " . ($_SERVER['HTTP_REFERER'] ?? '/Monovent/signup_process.php'));
        exit();
    }

    // =======================
    // Insert user
    // =======================
    try {
        $password_hash = password_hash($raw_password, PASSWORD_DEFAULT);

        $stmt1 = $pdo->prepare("
            INSERT INTO users (
                full_name, email, password_hash, phone,
                university, qualifications, date_of_birth, created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
        ");

        $stmt1->execute([
            $full_name,
            $email,
            $password_hash,
            $phone,
            $university,
            $qualifications,
            $date_of_birth
        ]);

        $user_id = $pdo->lastInsertId();

        // =======================
        // Session login
        // =======================
        $_SESSION['user_id'] = $user_id;
        $_SESSION['user_email'] = $email;
        $_SESSION['user_name'] = $full_name;
        $_SESSION['is_logged_in'] = true;

        $_SESSION['success'] = "Account created successfully!";
        header("Location: /Monovent/index.php");
        exit();

    } catch (Exception $e) {
        error_log("Account creation failed: " . $e->getMessage());
        $_SESSION['errors'] = ["Failed to save account. Please try again."];
        header("Location: " . ($_SERVER['HTTP_REFERER'] ?? '/Monovent/signup_process.php'));
        exit();
    }
}
?>
