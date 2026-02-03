<?php
require_once 'config/db.php';
session_start();

if (!isset($_SESSION['user_id'])) {
    header("Location: signin_process.php");
    exit();
}
$user_id = $_SESSION['user_id'];

$application_id = $_GET['application_id'] ?? 0;
if (!is_numeric($application_id)) {
    die("Invalid application.");
}

// Verify current user owns the event
$stmt = $pdo->prepare("
    SELECT a.*, e.user_id as event_owner, u.full_name as applicant_name, e.name as event_name
    FROM applications a
    JOIN events e ON a.event_id = e.id
    JOIN users u ON a.user_id = u.id
    WHERE a.id = ? AND e.user_id = ?
");
$stmt->execute([$application_id, $user_id]);
$app = $stmt->fetch();

if (!$app) {
    die("Access denied.");
}

// Update status
$stmt = $pdo->prepare("UPDATE applications SET status = 'accepted', reviewed_at = NOW() WHERE id = ?");
$stmt->execute([$application_id]);

// Notify applicant
$stmt = $pdo->prepare("
    INSERT INTO notifications (user_id, related_user_id, type, related_id, message)
    VALUES (?, ?, 'acceptance', ?, ?)
");
$message = "Your application to \"{$app['event_name']}\" was accepted!";
$stmt->execute([$app['user_id'], $user_id, $application_id, $message]);

$_SESSION['success'] = "Application accepted.";
header("Location: notifications.php");
exit();
?>