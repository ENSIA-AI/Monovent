<?php
session_start();
require 'config/pdo.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'error']);
    exit;
}

$userId = $_SESSION['user_id'];

/* OPTIONAL: delete profile image */
$stmt = $pdo->prepare("SELECT profile_picture FROM users WHERE id=?");
$stmt->execute([$userId]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!empty($user['profile_picture']) && file_exists($user['profile_picture'])) {
    unlink($user['profile_picture']);
}

/* DELETE USER */
$stmt = $pdo->prepare("DELETE FROM users WHERE id=?");
$stmt->execute([$userId]);

/* DESTROY SESSION */
session_unset();
session_destroy();

echo json_encode(['status' => 'success']);
