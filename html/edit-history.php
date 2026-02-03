<?php
// edit-history.php
require_once "../config/db.php"; // Make sure this file sets up $pdo (PDO connection)

$event_id = $_GET['id'] ?? null;
if (!$event_id) {
    die("No event ID provided.");
}

// Fetch the event
$stmt = $pdo->prepare("SELECT * FROM events WHERE id = ?");
$stmt->execute([$event_id]);
$event = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$event) {
    die("Event not found.");
}

// Initialize missing keys to avoid undefined array warnings
$event += [
    'name' => '',
    'description' => '',
    'date' => '',
    'time' => '',
    'location' => '',
    'contact_email' => '',
    'contact_phone' => '',
    'contact_linkedin' => '',
    'contact_instagram' => '',
    'image' => ''
];
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <link rel="stylesheet" href="/Monovent/css/style.css">
     <link rel="stylesheet" href="/Monovent/css/edit-history.css">
    <title>Edit History - Event #<?php echo htmlspecialchars($event_id); ?></title>
</head>
<body>
<h1>Edit History for Event: <?php echo htmlspecialchars($event['name']); ?></h1>

<p><strong>Description:</strong> <?php echo nl2br(htmlspecialchars($event['description'])); ?></p>
<p><strong>Date:</strong> <?php echo htmlspecialchars($event['date']); ?></p>
<p><strong>Time:</strong> <?php echo htmlspecialchars($event['time']); ?></p>
<p><strong>Location:</strong> <?php echo htmlspecialchars($event['location']); ?></p>

<?php if(!empty($event['image'])): ?>
    <p><strong>Image:</strong><br>
        <img src="/Monovent/<?php echo htmlspecialchars($event['image']); ?>" width="150">
    </p>
<?php endif; ?>

<p><strong>Email:</strong> <?php echo htmlspecialchars($event['contact_email'] ?? 'Not provided'); ?></p>
<p><strong>Phone:</strong> <?php echo htmlspecialchars($event['contact_phone'] ?? 'Not provided'); ?></p>
<p><strong>LinkedIn:</strong> <?php echo htmlspecialchars($event['contact_linkedin'] ?? 'Not provided'); ?></p>
<p><strong>Instagram:</strong> <?php echo htmlspecialchars($event['contact_instagram'] ?? 'Not provided'); ?></p>

<a href="edit-event.php?id=<?php echo htmlspecialchars($event_id); ?>">Edit Event</a>
</body>
</html>
