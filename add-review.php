<?php
session_start();
require_once 'config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('invalid');
}

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    exit('not_logged_in');
}

$reviewer_id = $_SESSION['user_id'];
$reviewee_id = $_POST['reviewee_id'] ?? null;
$rating = $_POST['rating'] ?? null;
$comment = trim($_POST['comment'] ?? '');

if (!$reviewee_id || !$rating || $comment === '') {
    http_response_code(400);
    exit('missing_fields');
}

/* CHECK: already reviewed? */
$stmt = $pdo->prepare("
    SELECT id FROM reviews
    WHERE reviewer_id = ? AND reviewee_id = ?
");
$stmt->execute([$reviewer_id, $reviewee_id]);

if ($stmt->rowCount() > 0) {
    exit('already_reviewed');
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
    header("Location: /Monovent/html/user_profile.php?id=$reviewee_id&review=success");
    exit;
} else {
    header("Location: /Monovent/html/user_profile.php?id=$reviewee_id&review=error");
    exit;
}
echo json_encode([
    'success' => true,
    'average' => $newAverage,
    'review_id' => $reviewId ?? null
]);
exit;
header('Content-Type: application/json');
