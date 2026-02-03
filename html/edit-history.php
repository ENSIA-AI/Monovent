<?php
require_once "../config/db.php"; // PDO connection

$errors = []; // Initialize $errors to avoid undefined variable

// Get the event ID from GET or POST
$event_id = $_GET['id'] ?? $_POST['event_id'] ?? null;

$event = null;

if ($event_id) {
    $stmt = $pdo->prepare("SELECT * FROM events WHERE id = ?");
    $stmt->execute([$event_id]);
    $event = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$event) {
        $errors[] = "Event not found!";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <link rel="stylesheet" href="/Monovent/css/style.css">
     <link rel="stylesheet" href="/Monovent/css/edit-history.css">
    <title>Edit Event</title>
</head>
<body>

<h1>Edit your event</h1>

<!-- Display errors if any -->
<?php if (!empty($errors)) : ?>
    <ul style="color:red;">
        <?php foreach ($errors as $err) : ?>
            <li><?php echo htmlspecialchars($err); ?></li>
        <?php endforeach; ?>
    </ul>
<?php endif; ?>

<form action="/Monovent/html/edit-history.php" method="POST" enctype="multipart/form-data">
    <input type="hidden" name="event_id" value="<?php echo htmlspecialchars($event_id); ?>">

    <p>
        <label>Event name</label><br>
        <input type="text" name="event_name" value="<?php echo $event['name'] ?? ''; ?>" required>
    </p>

    <p>
        <label>Event description</label><br>
        <textarea name="event_description" required><?php echo $event['description'] ?? ''; ?></textarea>
    </p>

    <p>
        <label>Event date</label><br>
        <input type="date" name="event_date" value="<?php echo $event['date'] ?? ''; ?>" required>
    </p>

    <p>
        <label>Event time</label><br>
        <input type="time" name="event_time" value="<?php echo $event['time'] ?? ''; ?>" required>
    </p>

    <p>
        <label>Event location</label><br>
        <input type="text" name="event_location" value="<?php echo $event['location'] ?? ''; ?>" required>
    </p>

    <p>
        <label>Event image</label><br>
        <input type="file" name="event_image">
        <?php if (!empty($event['image'])): ?>
            <br>Current image: <img src="/Monovent/<?php echo htmlspecialchars($event['image']); ?>" width="100">
        <?php endif; ?>
    </p>

    <p>
        <label>Email</label><br>
        <input type="email" name="contact_email" value="<?php echo $event['contact_email'] ?? ''; ?>" required>
    </p>

    <p>
        <label>Phone</label><br>
        <input type="tel" name="contact_phone" value="<?php echo $event['contact_phone'] ?? ''; ?>" required>
    </p>

    <p>
        <label>LinkedIn</label><br>
        <input type="url" name="contact_linkedin" value="<?php echo $event['contact_linkedin'] ?? ''; ?>">
    </p>

    <p>
        <label>Instagram</label><br>
        <input type="url" name="contact_instagram" value="<?php echo $event['contact_instagram'] ?? ''; ?>">
    </p>

    <button type="submit" name="save">Save changes</button>
    <button type="submit" name="delete" onclick="return confirm('Are you sure?');">Delete Event</button>
</form>

</body>
</html>
