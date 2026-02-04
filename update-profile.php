<?php
session_start();
require 'config/db.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'error']);
    exit;
}

$userId = $_SESSION['user_id'];
header('Content-Type: application/json');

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

$github = $_POST['github'] ?? null;
$twitter = $_POST['twitter'] ?? null;
$instagram = $_POST['instagram'] ?? null;
$linkedin = $_POST['linkedin'] ?? null;
$facebook = $_POST['facebook'] ?? null;
$pinterest = $_POST['pinterest'] ?? null;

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
    $sql .= ", profile_photo=?";
    $params[] = $profilePicturePath;
}

$sql .= " WHERE id=?";
$params[] = $userId;

$stmt = $pdo->prepare($sql);
$stmt->execute($params);

echo json_encode(['status' => 'success']);

if(isset($_POST['skills'])){
    $skills = json_decode($_POST['skills'], true);
    $pdo->prepare("DELETE FROM user_skills WHERE user_id=?")->execute([$userId]);
    foreach($skills as $skill_id){
        $pdo->prepare("INSERT INTO user_skills(user_id, skill_id) VALUES(?,?)")->execute([$userId, $skill_id]);
    }
}

if(isset($_POST['languages'])){
    $languages = json_decode($_POST['languages'], true);
    $pdo->prepare("DELETE FROM user_languages WHERE user_id=?")->execute([$userId]);
    foreach($languages as $lang_id){
        $pdo->prepare("INSERT INTO user_languages(user_id, language_id) VALUES(?,?)")->execute([$userId, $lang_id]);
    }
}
