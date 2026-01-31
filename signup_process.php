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
   
    // WE NEED TO VALIDATE USER INPUT //////////////////
    ////////////////////////////////////////////////////



    // VERIFY IF THE EMAIL IS ALREADY USED 
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$email]);

    if ($stmt->rowCount() > 0) {
        echo "This email is already registered!";
        exit();
    }


    
try{
    $stmt1 = $pdo->prepare("
        INSERT INTO users (
        full_name, email, password_hash, phone, university, qualifications, date_of_birth, created_at )
        VALUES (?, ?, ?, ?, ?, ?, ?,  NOW()) ");

    $stmt1->execute([
        $full_name,
        $email,
        $password,
        $phone,
        $university,
         $qualifications,
          $date_of_birth,
    ]);
    
    $user_id = $pdo->lastInsertId();


    // save login info
    $_SESSION['user_id'] = $user_id;
    $_SESSION['user_email'] = $email;
    $_SESSION['user_name'] = $full_name;
    $_SESSION['is_logged_in'] = true;

    $_SESSION['success'] = "account  created successfully!";
    header("Location: /Monovent/index.php");
    exit();

} catch (Exception $e){
    error_log("account  creation failed: " . $e->getMessage());
    $_SESSION['errors'] = ["Failed to save account. Please try again."];
    header("Location: " . ($_SERVER['HTTP_REFERER'] ?? '/Monovent/signup_process.php'));
    exit();
}

}
?>