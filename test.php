<?php
require_once 'config/db.php';

$stmt = $pdo->query("SELECT COUNT(*) FROM users");
$count = $stmt->fetchColumn();

echo "✅ Connected! Users in database: " . $count;
?>