<?php
require_once 'config/db.php';
session_start();

if (!isset($_GET['event_id']) || !is_numeric($_GET['event_id'])) {
    die("Invalid event.");
}
$event_id = (int)$_GET['event_id'];

$stmt = $pdo->prepare("SELECT * FROM events WHERE id = ?");
$stmt->execute([$event_id]);
$event = $stmt->fetch();
if (!$event) {
    die("Event not found.");
}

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
    <title><?= htmlspecialchars($event['name']) ?></title>
    <link rel="stylesheet" href="/Monovent/css/details.css">
</head>

<body>
    <header>
        <h1>MONOVENT</h1>
        <nav>
            <ul>
                <li><a href="/Monovent/index.php#home">Home</a></li>
                <li><a href="/Monovent/index.php#ourservices">Services</a></li>
                <li><a href="/Monovent/index.php#exploreevent">Events</a></li>
                <li><a href="/Monovent/index.php#aboutus">About</a></li>
                <li><a href="/Monovent/index.php#contact">Contact</a></li>
                <li><a href="/Monovent/html/user_profile.php">profile</a></li>
                <li><a href="notifications.php">Notifications</a></li>
            </ul>
        </nav>
    </header>

    <section id="event-header">
        <div id="event-content">
            <div id="event-title">
                <h1><?= htmlspecialchars($event['name']) ?></h1>
            </div>
            <img class="eventimage" id="event-image" src="/Monovent/<?= htmlspecialchars($event['image_url']) ?>" alt="Event Image">
            <p id="event-description"><?= htmlspecialchars($event['description']) ?></p>

            <div id="event-meta">
                <p><span id="event-date">Date: <?= htmlspecialchars($event['date']) ?></span></p>
                <p><span id="event-time">Time: <?= htmlspecialchars($event['time']) ?></span></p>
                <p>Location: <span id="event-location"><a href="<?= htmlspecialchars($event['location']) ?>" target="_blank"><?= htmlspecialchars($event['location']) ?></a></span></p>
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
            <p><span class="icon">📧</span> <?= htmlspecialchars($event['contact_email']) ?></p>
            <p><span class="icon">📞</span> <?= htmlspecialchars($event['contact_phone']) ?></p>
            <?php if ($event['linkedin_url']): ?>
                <p><span class="icon">💼</span> <a href="<?= htmlspecialchars($event['linkedin_url']) ?>" target="_blank">LinkedIn Profile</a></p>
            <?php endif; ?>
            <?php if ($event['instagram_url']): ?>
                <p><span class="icon">📷</span> <a href="<?= htmlspecialchars($event['instagram_url']) ?>" target="_blank">Instagram Profile</a></p>
            <?php endif; ?>
        </div>
    </section>

    <!-- ✅ join button now passes event_id correctly -->
    <div class="nav-buttons">
        <a href="/Monovent/index.php#exploreevent" id="back">back</a>
        <a href="joinevent.php?event_id=<?= $event_id ?>" id="join">join</a>
    </div>

    <footer>
        <p>&copy; 2025 Monovent. All rights reserved.</p>
    </footer>
</body>

</html>