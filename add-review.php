<?php
session_start();
require_once 'config/db.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
    exit;
}

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Not logged in']);
    exit;
}

$reviewer_id = $_SESSION['user_id'];
$reviewee_id = $_POST['reviewee_id'] ?? null;
$rating = $_POST['rating'] ?? null;
$comment = trim($_POST['comment'] ?? '');

if (!$reviewee_id || !$rating || $comment === '') {
    echo json_encode(['success' => false, 'message' => 'Missing fields']);
    exit;
}

/* CHECK: already reviewed? */
$stmt = $pdo->prepare("
    SELECT id FROM reviews
    WHERE reviewer_id = ? AND reviewee_id = ?
");
$stmt->execute([$reviewer_id, $reviewee_id]);

if ($stmt->rowCount() > 0) {
    echo json_encode(['success' => false, 'message' => 'You have already reviewed this user']);
    exit;
}

/* INSERT review */
$stmt = $pdo->prepare("
    INSERT INTO reviews (reviewer_id, reviewee_id, rating, comment, created_at)
    VALUES (?, ?, ?, ?, NOW())
");

$success = $stmt->execute([
    $reviewer_id,
    $reviewee_id,
    $rating,
    $comment
]);

if ($success) {
    // Get the new review ID
    $newReviewId = $pdo->lastInsertId();
    
    // Get reviewer name
    $stmt = $pdo->prepare("SELECT full_name FROM users WHERE id = ?");
    $stmt->execute([$reviewer_id]);
    $reviewer_name = $stmt->fetchColumn();
    
    // Get new average rating
    $stmt = $pdo->prepare("
        SELECT AVG(rating) as avg_rating 
        FROM reviews 
        WHERE reviewee_id = ?
    ");
    $stmt->execute([$reviewee_id]);
    $avgResult = $stmt->fetch();
    
    echo json_encode([
        'success' => true,
        'review_id' => $newReviewId,
        'reviewer_name' => $reviewer_name,
        'average' => $avgResult['avg_rating'] ? round($avgResult['avg_rating'], 1) : 0
    ]);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to post review']);
}
exit;