<?php


session_start();
require_once __DIR__ . '/config/db.php';


if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $full_name = $_POST['fullname'];
    $email = $_POST['email'];
   $password = password_hash($_POST['password'], PASSWORD_DEFAULT);
    $phone = $_POST['phone'];
    $university = $_POST['university'];
    $qualifications = $_POST['qualifications'];
    $date_of_birth = $_POST['date_of_birth'];
    $gender = null;
    $skills = $_POST['skills'];
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$email]);

    if ($stmt->rowCount() > 0) {
        echo "This email is already registered!";
        exit();
    }

    $verification_code = rand(100000, 999999);
     //echo "Verification code: " . $verification_code;   //mb3d yangL3

    $_SESSION['signup_data'] = [
        'full_name' => $full_name,
        'email' => $email,
        'password' => $password, 
        'phone' => $phone,
        'university' => $university,
        'qualifications' => $qualifications,
        'date_of_birth' => $date_of_birth,
        'gender' => $gender,
        'skills' => $skills,
        'verification_code' => $verification_code
    ];
    // After line: $_SESSION['signup_data'] = [...];
echo "<div style='background:yellow;padding:20px;margin:20px;position:fixed;top:0;left:0;z-index:9999;'>";
echo "<h3>TEST MODE - Your verification code:</h3>";
echo "<h1 style='color:red;'>" . $verification_code . "</h1>";
echo "</div>";
    $to = $email;
    $subject = "Your Verification Code";
    $message = "Your verification code is: $verification_code";
    $headers = "From: no-reply@monovent.com";

    // if (mail($to, $subject, $message, $headers)) {
        
    //     header("Location: verificationCode.php");
    //     exit();
    // } else {
    //     echo "Failed to send verification email!";
    // }
      header("Location: verificationCode.php");
     exit();
}
?>