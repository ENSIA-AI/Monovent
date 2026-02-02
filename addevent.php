<?php
require_once '../config/db.php';
session_start();

if (!isset($_SESSION['user_id'])) {
    header("Location: /Monovent/html/signin.php");
    exit();
}
$user_id = $_SESSION['user_id'];

$errors = [];
$image_path_for_db = null;

$Eventname = trim($_POST['Eventname']);
$Eventdisc = trim($_POST['Eventdiscription']);
$Eventtime = trim($_POST['Eventtime']);
$Eventdate = trim($_POST['Eventdate']);
$Eventlocation = trim($_POST['Eventlocation']);
$email = trim($_POST['email']);
$phone = trim($_POST['phone']);
$linkedin = trim($_POST['linkedin']);
$Instagram = trim($_POST['Instagram']);

if(empty($Eventname) ||empty($Eventdisc) ||empty($Eventtime) ||empty($Eventdate) ||empty($Eventlocation) ||empty($email) ||empty($phone) ||empty($linkedin) ||empty($Instagram)){
    $errors[] = "you need to fill all the required information"; 
}

$addedroles = $_POST['roles'] ?? [];
if (empty($addedroles) || !is_array($addedroles)) {
    $errors[] = "At least one role is required.";
} else {
    foreach ($addedroles as $role) {
        $name = trim($role['name'] ?? '');
        $desc = trim($role['description'] ?? '');
        $type = $role['type'] ?? '';

        if (empty($name) || empty($desc) || !in_array($type, ['paid', 'volunteer'])) {
            $errors[] = "Each role must have a valid name, description, and type.";
            break;
        }
    }
}

$image = $_FILES['eventimage'] ?? null;

if (!$image || $image['error'] !== UPLOAD_ERR_OK) {
    $errors[] = "Please upload a valid image.";
} else {
    $filename = $image['name'];
    $tmp_path = $image['tmp_name'];
    $file_size = $image['size'];
    $file_type = $image['type'];

    // Allow only images
    $allowed_types = ['image/jpeg', 'image/png', 'image/gif'];
    if (!in_array($file_type, $allowed_types)) {
        $errors[] = "Only JPG, PNG, or GIF images allowed.";
    }
    elseif ($file_size > 5 * 1024 * 1024) {
        $errors[] = "Image must be less than 5MB.";
    } else {
        $upload_dir = '../uploads/';
        if (!is_dir($upload_dir)) mkdir($upload_dir, 0777, true);
        
        $new_filename = uniqid() . '_' . basename($filename);
        $destination = $upload_dir . $new_filename;

        if (move_uploaded_file($tmp_path, $destination)) {
            $image_path_for_db = 'uploads/' . $new_filename;
        } else {
            $errors[] = "Failed to save image.";
        }
    }
}

if (!empty($errors)) {
    $_SESSION['errors'] = $errors;
    header("Location: " . $_SERVER['HTTP_REFERER']);
    exit();
}


try{
    $stmt = $pdo->prepare("
        INSERT INTO events (
        user_id, name, description, date, time, location,image_url, contact_email, contact_phone, linkedin_url, instagram_url,created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW()) ");

    $stmt->execute([
        $user_id,
        $Eventname,
        $Eventdisc,
        $Eventdate,
        $Eventtime,
        $Eventlocation,
        $image_path_for_db,
        $email,
        $phone,
        $linkedin,
        $Instagram
    ]);
    $event_id = $pdo->lastInsertId();

        foreach ($addedroles as $role) {
        // Insert role (you can allow duplicates — or check if exists later)
        $stmt = $pdo->prepare("
        INSERT INTO roles (name, description, type, created_at)
        VALUES (?, ?, ?, NOW())
        ");
        $stmt->execute([$role['name'], $role['description'], $role['type']]);
        $role_id = $pdo->lastInsertId();

        // Link role to event
        $stmt = $pdo->prepare("
            INSERT INTO event_roles (event_id, role_id, created_at)
            VALUES (?, ?, NOW())
…       ");
        $stmt->execute([$event_id, $role_id]);
    }

    $_SESSION['success'] = "Event created successfully!";
    header("Location: ../index.php");
    exit();

} catch (Exception $e){
    error_log("Event creation failed: " . $e->getMessage());
    $_SESSION['errors'] = ["Failed to save event. Please try again."];
    header("Location: " . ($_SERVER['HTTP_REFERER'] ?? '../addevent.php'));
    exit();
}

?>