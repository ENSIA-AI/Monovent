<?php
session_start();
require_once "../config/db.php";

// Get user ID from URL or session
$profile_user_id = isset($_GET['user_id']) ? (int)$_GET['user_id'] : ($_SESSION['user_id'] ?? 0);

if (!$profile_user_id) {
    die("User not specified.");
}

// Fetch user info for header
$stmt = $pdo->prepare("SELECT full_name FROM users WHERE id = ?");
$stmt->execute([$profile_user_id]);
$user = $stmt->fetch();

// Fetch ALL accepted events for this user
$stmt = $pdo->prepare("
    SELECT e.*, a.created_at as joined_date
    FROM events e
    JOIN applications a ON e.id = a.event_id
    WHERE a.user_id = ? 
    AND a.status = 'accepted'
    ORDER BY a.created_at DESC
");
$stmt->execute([$profile_user_id]);
$allPortfolio = $stmt->fetchAll(PDO::FETCH_ASSOC);
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <title><?= htmlspecialchars($user['full_name'] ?? 'User') ?>'s Portfolio - Monovent</title>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="/Monovent/css/style.css">
    <link rel="stylesheet" href="/Monovent/css/full-portfolio.css">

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
                <li><a href="/Monovent/notifications.php">Notifications</a></li>
            </ul>
        </nav>
    </header>

    <div class="full-view-container">
        <div class="full-view-header">
            <h1><?= htmlspecialchars($user['full_name'] ?? 'User') ?>'s Portfolio</h1>
            <p>All accepted events - <span id="itemCount"><?= count($allPortfolio) ?></span> events</p>
        </div>

        <?php if (!empty($allPortfolio)): ?>
            <div class="full-cards-grid" id="portfolioGrid">
                <?php foreach ($allPortfolio as $event): ?>
                    <div class="full-card">
                        <div class="full-card-image">
                            <img src="<?= htmlspecialchars($event['image_url'] ?: "/Monovent/img/portofolio1.jpg") ?>"
                                alt="<?= htmlspecialchars($event['name']) ?>">
                        </div>
                        <div class="full-card-content">
                            <div class="full-card-title"><?= htmlspecialchars($event['name']) ?></div>
                            <div class="full-card-date">
                                Event: <?= date("F j, Y", strtotime($event['date'])) ?><br>
                                Joined: <?= date("F j, Y", strtotime($event['joined_date'])) ?>
                            </div>
                            <div class="full-card-text"><?= htmlspecialchars($event['description']) ?></div>
                            <div class="full-card-tags">
                                <span class="tag">Accepted Event</span>
                                <?php if ($event['location']): ?>
                                    <span class="tag"><?= htmlspecialchars($event['location']) ?></span>
                                <?php endif; ?>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        <?php else: ?>
            <div class="no-results">
                <h3>No events in portfolio yet</h3>
                <p>Join events and get accepted to see them here!</p>
            </div>
        <?php endif; ?>

        <a href="/Monovent/html/user_profile.php?id=<?= $profile_user_id ?>&tab=experience" class="back-btn">← Back to Profile</a>
    </div>
</body>

</html>