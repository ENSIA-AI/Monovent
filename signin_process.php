<?php
session_start();
require_once __DIR__ . '/config/db.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';

    // 1️⃣ تحقق بسيط من الإدخال
    if (empty($email) || empty($password)) {
        $_SESSION['errors'] = ["Email and password are required"];
        header("Location: /Monovent/html/signin.php");
        exit();
    }

    // 2️⃣ جلب المستخدم من قاعدة البيانات
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    // 3️⃣ التحقق من وجود المستخدم وكلمة المرور
    if (!$user || !password_verify($password, $user['password_hash'])) {
        $_SESSION['errors'] = ["Invalid email or password"];
        header("Location: /Monovent/html/signin.php");
        exit();
    }

    // 4️⃣ إنشاء جلسة تسجيل الدخول
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['user_email'] = $user['email'];
    $_SESSION['user_name'] = $user['full_name'];
    $_SESSION['is_logged_in'] = true;

    // (اختياري) remember me
    if (isset($_POST['remember'])) {
        setcookie("remember_email", $email, time() + (30 * 24 * 60 * 60), "/");
    }

    // 5️⃣ تحويل إلى الصفحة الرئيسية
    header("Location: /Monovent/index.php");
    exit();
}
