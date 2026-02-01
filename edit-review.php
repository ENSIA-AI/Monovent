<?php
require __DIR__ . '/config/db.php';
session_start();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $review_id = intval($_POST['id']);
    $text = trim($_POST['text']);
    $user_id = $_SESSION['user_id'];

    $stmt = $pdo->prepare("
        UPDATE reviews 
        SET comment = ?
        WHERE id = ? AND reviewer_id = ?
    ");

    echo $stmt->execute([$text, $review_id, $user_id]) ? 'success' : 'error';
}

