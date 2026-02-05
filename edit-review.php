<?php
require __DIR__ . '/config/db.php';
session_start();

header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Not logged in']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request']);
    exit;
}

$review_id = (int)($_POST['id'] ?? 0);
$rating    = (int)($_POST['rating'] ?? 0);
$comment   = trim($_POST['comment'] ?? '');
$profile_user_id  = $_SESSION['user_id'];

if ($review_id <= 0 || $rating < 1 || $rating > 5 || $comment === '') {
    echo json_encode(['success' => false, 'message' => 'Invalid data']);
    exit;
}

/* Update review */
$stmt = $pdo->prepare("
    UPDATE reviews 
    SET rating = ?, comment = ?
    WHERE id = ? AND reviewer_id = ?
");
$stmt->execute([$rating, $comment, $review_id, $profile_user_id]);

/* Get reviewee */
$stmt = $pdo->prepare("SELECT reviewee_id FROM reviews WHERE id = ?");
$stmt->execute([$review_id]);
$reviewee_id = $stmt->fetchColumn();

/* Recalculate average */
$stmt = $pdo->prepare("
    SELECT AVG(rating) 
    FROM reviews 
    WHERE reviewee_id = ?
");
$stmt->execute([$reviewee_id]);
$newAverage = (float)$stmt->fetchColumn();

echo json_encode([
    'success' => true,
    'average' => round($newAverage, 1)
]);
exit;
