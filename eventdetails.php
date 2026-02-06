<?php
require_once 'config/db.php';
session_start();

// Validate event_id from URL
if (!isset($_GET['event_id']) || !is_numeric($_GET['event_id'])) {
    die("Invalid event.");
}
$event_id = (int)$_GET['event_id'];

// Fetch event
$stmt = $pdo->prepare("SELECT * FROM events WHERE id = ?");
$stmt->execute([$event_id]);
$event = $stmt->fetch();

if (!$event) {
    die("Event not found.");
}

// Fetch roles for this event
$stmt = $pdo->prepare("
    SELECT r.* 
    FROM roles r
    JOIN event_roles er ON r.id = er.role_id
    WHERE er.event_id = ?
");
$stmt->execute([$event_id]);
$roles = $stmt->fetchAll();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($event['name']) ?> - Monovent</title>
    <link rel="stylesheet" href="/Monovent/css/details.css">
</head>
<body>
    <header>
        <h1>MONOVENT</h1>
        <nav>
            <ul>
                <li><a href="index.php#home">Home</a></li>
                <li><a href="index.php#ourservices">Services</a></li>
                <li><a href="index.php#exploreevent">Events</a></li>
                <li><a href="index.php#aboutus">About</a></li>
                <li><a href="index.php#contact">Contact</a></li>
                <li><a href="/Monovent/html/user_profile.php">Profile</a></li>
                <li><a href="notifications.php">Notifications</a></li>
            </ul>
        </nav>
    </header>

    <section id="event-header">
<div id="event-content">
    <div id="event-title">
        <h1><?= htmlspecialchars($event['name']) ?></h1>
    </div>
    <div id="event-main">
        <div id="event-text">
            <p><?= htmlspecialchars($event['description']) ?></p>
        </div>
        <div id="event-image">
            <img class="eventimage" src="<?= htmlspecialchars($event['image_url']) ?>" alt="Event Image">
        </div>
    </div>
    <div id="event-meta">
        <p><strong>Date:</strong> <?= htmlspecialchars($event['date']) ?></p>
        <p><strong>Time:</strong> <?= htmlspecialchars($event['time']) ?></p>
        <p><strong>Location:</strong> <?= htmlspecialchars($event['location']) ?></p>
    </div>
</div>
    </section>

    <section id="roles-section">
        <h2>Available Roles</h2>
        <div id="roles-container">
            <?php if ($roles): ?>
                <?php foreach ($roles as $role): ?>
                    <div class="role-card">
                        <h3><?= htmlspecialchars($role['name']) ?></h3>
                        <p><?= htmlspecialchars($role['description']) ?></p>
                        <p><strong>Type:</strong> <?= htmlspecialchars($role['type']) ?></p>
                    </div>
                <?php endforeach; ?>
            <?php else: ?>
                <p>No roles available for this event.</p>
            <?php endif; ?>
        </div>
    </section>

    <section id="contact-info">
        <h2>Contact</h2>
        <div id="info">
            <p>Email: <?= htmlspecialchars($event['contact_email']) ?></p>
            <p>Phone: <?= htmlspecialchars($event['contact_phone']) ?></p>
            <?php if (!empty($event['linkedin_url'])): ?>
                <p><a href="<?= htmlspecialchars($event['linkedin_url']) ?>" target="_blank">LinkedIn</a></p>
            <?php endif; ?>
            <?php if (!empty($event['instagram_url'])): ?>
                <p><a href="<?= htmlspecialchars($event['instagram_url']) ?>" target="_blank">Instagram</a></p>
            <?php endif; ?>
        </div>
    </section>

    <div class="nav-buttons">
        <a href="index.php#exploreevent" id="back">Back</a>
        <a href="joinevent.php?event_id=<?= $event_id ?>" id="join">Join Event</a>
    </div>

    <footer>
        <p>&copy; 2025 Monovent. All rights reserved.</p>
    </footer>
</body>
</html>