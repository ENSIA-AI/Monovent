<?php
session_start();
require 'config/pdo.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'error']);
    exit;
}

$userId = $_SESSION['user_id'];

$fullName = $_POST['full_name'] ?? null;
$phone = $_POST['phone'] ?? null;
$email = $_POST['email'] ?? null;
$dob = $_POST['date_of_birth'] ?? null;
$location = $_POST['location'] ?? null;
$availability = $_POST['availability'] ?? null;
$experience = $_POST['years_of_experience'] ?? null;
$about = $_POST['about'] ?? null;
$university = $_POST['university'] ?? null;
$qualifications = $_POST['qualifications'] ?? null;

$github = $_POST['github_url'] ?? null;
$twitter = $_POST['twit_url'] ?? null;
$instagram = $_POST['instagram_url'] ?? null;
$linkedin = $_POST['linkedin_url'] ?? null;
$facebook = $_POST['fb_url'] ?? null;
$pinterest = $_POST['pin_url'] ?? null;
/* IMAGE UPLOAD */
$profilePicturePath = null;

if (!empty($_FILES['profile_picture']['name'])) {
    $folder = 'uploads/profile/';
    if (!is_dir($folder)) mkdir($folder, 0755, true);

    $fileName = time() . '_' . basename($_FILES['profile_picture']['name']);
    $targetPath = $folder . $fileName;

    move_uploaded_file($_FILES['profile_picture']['tmp_name'], $targetPath);
    $profilePicturePath = $targetPath;
}

$sql = "
UPDATE users SET
    full_name=?,
    phone=?,
    email=?,
    date_of_birth=?,
    location=?,
    availability=?,
    years_of_experience=?,
    about=?,
    university=?,
    qualifications=?,
    github_url=?,
    twit_url=?,
    instagram_url=?,
    linkedin_url=?,
    fb_url=?,
    pin_url=?
";

$params = [
    $fullName, $phone, $email, $dob, $location,
    $availability, $experience, $about,
    $university, $qualifications,
    $github, $twitter, $instagram,
    $linkedin, $facebook, $pinterest
];

if ($profilePicturePath) {
    $sql .= ", profile_picture=?";
    $params[] = $profilePicturePath;
}

$sql .= " WHERE id=?";
$params[] = $userId;

$stmt = $pdo->prepare($sql);
$stmt->execute($params);

echo json_encode(['status' => 'success']);
