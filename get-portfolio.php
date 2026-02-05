<?php
// get-portfolio.php
session_start();
require_once "config/db.php";

if (!isset($_GET['user_id'])) {
    http_response_code(400);
    echo json_encode(['error' => 'No user specified']);
    exit;
}

$user_id = intval($_GET['user_id']);

$stmt = $pdo->prepare("
    SELECT id, name AS title, date, description, image_url AS image
    FROM events
    WHERE user_id = ?
    ORDER BY created_at DESC
");
$stmt->execute([$user_id]);
$portfolio = $stmt->fetchAll(PDO::FETCH_ASSOC);

foreach ($portfolio as &$item) {
    // Optional: add tags/categories dynamically if you have them in DB
    $item['tags'] = []; // or fetch from another table
    $item['category'] = 'web'; // or dynamic
}

header('Content-Type: application/json');
echo json_encode($portfolio);
