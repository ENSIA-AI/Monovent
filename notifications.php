<?php
require_once 'config/db.php';
session_start();

if (!isset($_SESSION['user_id'])) {
    header("Location: signup.html");
    exit();
}
$user_id = $_SESSION['user_id'];

// Mark all as read
$stmt = $pdo->prepare("UPDATE notifications SET is_read = 1 WHERE user_id = ?");
$stmt->execute([$user_id]);

// Fetch notifications with sender name
$stmt = $pdo->prepare("
    SELECT n.*, u.full_name as actor_name
    FROM notifications n
    JOIN users u ON n.related_user_id = u.id
    WHERE n.user_id = ?
    ORDER BY n.created_at DESC
");
$stmt->execute([$user_id]);
$notifications = $stmt->fetchAll();
?>

<!DOCTYPE html>
<html>
<head>
    <title>Notifications</title>
    <style>
        .notification { border-bottom: 1px solid #eee; padding: 15px 0; }
        .actions { margin-top: 10px; }
        .actions a { margin-right: 15px; text-decoration: none; color: #007bff; }
    </style>
</head>
<body>
    <h1>Notifications</h1>
    <a href="index.php">← Back to Home</a>

    <?php if ($notifications): ?>
        <?php foreach ($notifications as $notif): ?>
            <div class="notification">
                <p><?= htmlspecialchars($notif['message']) ?></p>
                <small><?= $notif['created_at'] ?> • From: <?= htmlspecialchars($notif['actor_name']) ?></small>

                <?php if ($notif['type'] === 'application'): ?>
                    <div class="actions">
                        <a href="accept_application.php?application_id=<?= $notif['related_id'] ?>">Accept</a>
                        <a href="reject_application.php?application_id=<?= $notif['related_id'] ?>">Reject</a>
                    </div>
                <?php endif; ?>
            </div>
        <?php endforeach; ?>
    <?php else: ?>
        <p>No notifications.</p>
    <?php endif; ?>
</body>
</html>