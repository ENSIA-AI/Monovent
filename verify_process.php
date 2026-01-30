<?php
session_start();
require 'db.php';
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
     $input_code = $_POST['digit1'] . $_POST['digit2'] . $_POST['digit3'] . $_POST['digit4'] . $_POST['digit5'] . $_POST['digit6'];
     if (!isset($_SESSION['signup_data'])) {
        die("No signup data found. Please start the sign up process again.");
    }
    $signup_data = $_SESSION['signup_data'];
      if ($input_code == $signup_data['verification_code']) {
        
 $password_hash = password_hash($signup_data['password'], PASSWORD_DEFAULT);
      $stmt = $pdo->prepare("
            INSERT INTO users 
            (full_name, email, password_hash, phone, university, qualifications, date_of_birth, gender, skills)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([
            $signup_data['full_name'],
            $signup_data['email'],
            $password_hash,
            $signup_data['phone'],
            $signup_data['university'],
            $signup_data['qualifications'],
            $signup_data['date_of_birth'],
            $signup_data['gender'],
            $signup_data['skills']
        ]);
        $_SESSION['user_id'] = $pdo->lastInsertId();
        $_SESSION['full_name'] = $signup_data['full_name'];
         unset($_SESSION['signup_data']);

        header("Location: user_profile.php"); // إعادة التوجيه لصفحة المستخدم
        exit();
    } else {
        echo "Incorrect verification code!";
          }
}
?>