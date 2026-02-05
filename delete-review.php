<?php
require __DIR__ . '/config/db.php';
session_start();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $review_id = intval($_POST['id']);
    $profile_user_id = $_SESSION['user_id'];

    $stmt = $pdo->prepare("
        DELETE FROM reviews 
        WHERE id = ? AND reviewer_id = ?
    ");

    echo $stmt->execute([$review_id, $profile_user_id]) ? 'success' : 'error';
}
