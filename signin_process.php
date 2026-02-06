<?php
session_start();
require_once __DIR__ . '/config/db.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $errors = [];
        function clean($value) {
        return trim(htmlspecialchars($value));
    }


    $email = clean($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
         if (empty($email)) {
      $errors[] = "Email is required";
     } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
         $errors[] = "Invalid email format";
     }
       if (empty($password)) {
        $errors[] = "Password is required";
            } elseif (strlen($password) < 6) {
         $errors[] = "Password must be at least 6 characters";
    }



    
        if (!empty($errors)) {
        $_SESSION['errors'] = $errors;
        header("Location: /Monovent/html/signin.php");
        exit();
    }


    
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

   
    if (!$user || !password_verify($password, $user['password_hash'])) {
        $_SESSION['errors'] = ["Invalid email or password"];
        header("Location: /Monovent/html/signin.php");
        exit();
    }

    
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['user_email'] = $user['email'];
    $_SESSION['user_name'] = $user['full_name'];
    $_SESSION['is_logged_in'] = true;

    
    if (isset($_POST['remember'])) {
        setcookie("remember_email", $email, time() + (30 * 24 * 60 * 60), "/");
    }

    
    header("Location: /Monovent/index.php");
    exit();
}
