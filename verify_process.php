<?php
session_start();
require_once __DIR__ . '/config/db.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Combine the 6 digits into one code
    $input_code = $_POST['digit1'] . $_POST['digit2'] . $_POST['digit3'] . $_POST['digit4'] . $_POST['digit5'] . $_POST['digit6'];
    
    // Check if signup data exists in session
    if (!isset($_SESSION['signup_data'])) {
        die("No signup data found. Please start the signup process again.");
    }
    
    $signup_data = $_SESSION['signup_data'];
    
    // Verify the code
    if ($input_code == $signup_data['verification_code']) {
        // Hash the password
        $password_hash = password_hash($signup_data['password'], PASSWORD_DEFAULT);
        
        // Insert user into database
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
        
        // Set session variables
        $_SESSION['user_id'] = $pdo->lastInsertId();
        $_SESSION['full_name'] = $signup_data['full_name'];
        
        // Clear signup data
        unset($_SESSION['signup_data']);
        
        // Redirect to user profile
        header("Location: html/user_profile.html");
        exit();
    } else {
        // Invalid code - redirect back with error
        $_SESSION['verification_error'] = "Invalid verification code!";
        header("Location: html/verificationCode.php");
        exit();
    }
}
?>