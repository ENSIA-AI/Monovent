<?php
session_start();
require_once __DIR__ . '/config/db.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $errors = [];

    function clean($v) {
        return trim(htmlspecialchars($v));
    }

    // =======================
    // Get inputs
    // =======================
    $full_name      = clean($_POST['fullname'] ?? '');
    $email          = clean($_POST['email'] ?? '');
    $raw_password   = $_POST['password'] ?? '';
    $phone          = clean($_POST['phone'] ?? '');
    $date_of_birth  = $_POST['date_of_birth'] ?? '';
    $qualifications  = clean($_POST['qualifications'] ?? '');
    $university     = clean($_POST['university'] ?? '');


    // =======================
    // Validation
    // =======================

    // Full name
    if (empty($full_name)) {
        $errors['fullname'] = "Full name is required";
    } elseif (strlen($full_name) < 3) {
        $errors['fullname'] = "Full name must be at least 3 characters";
    }

    // Email
    if (empty($email)) {
        $errors['email'] = "Email is required";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors['email'] = "Invalid email format";
    }

    // Password
    if (empty($raw_password)) {
        $errors['password'] = "Password is required";
    } elseif (strlen($raw_password) < 6) {
        $errors['password'] = "Password must be at least 6 characters";
    }

    // Phone (05 / 06 / 07 + 10 digits)
    if (empty($phone)) {
        $errors['phone'] = "Phone number is required";
    } elseif (!preg_match('/^(05|06|07)[0-9]{8}$/', $phone)) {
        $errors['phone'] = "Phone must start with 05, 06, or 07 and have 10 digits";
    }

    // Age > 13
    if (empty($date_of_birth)) {
        $errors['date_of_birth'] = "Date of birth is required";
    } else {
        $age = (new DateTime())->diff(new DateTime($date_of_birth))->y;
        if ($age < 13) {
            $errors['date_of_birth'] = "You must be older than 13";
        }
    }

    // =======================
    // If errors → back
    // =======================
    if (!empty($errors)) {
        $_SESSION['errors'] = $errors;
        $_SESSION['old'] = $_POST;
        header("Location: /Monovent/signup.php");
        exit();
    }

    // =======================
    // Email already exists?
    // =======================
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);

    if ($stmt->rowCount() > 0) {
        $_SESSION['errors']['email'] = "This email is already registered";
        $_SESSION['old'] = $_POST;
        header("Location: /Monovent/signup.php");
        exit();
    }

    // =======================
    // Insert user
    // =======================
    $password_hash = password_hash($raw_password, PASSWORD_DEFAULT);

    $stmt = $pdo->prepare("
        INSERT INTO users (full_name, email, password_hash, phone, date_of_birth, qualifications, university, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
    ");

    $stmt->execute([
        $full_name,
        $email,
        $password_hash,
        $phone,
        $date_of_birth,
        $qualifications,
        $university
    ]);

    // Login
    $_SESSION['user_id'] = $pdo->lastInsertId();
    $_SESSION['user_email'] = $email;
    $_SESSION['user_name'] = $full_name;
    $_SESSION['is_logged_in'] = true;

    header("Location: /Monovent/index.php");
    exit();
}
?>