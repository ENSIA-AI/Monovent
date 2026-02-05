<?php
// edit-history.php
require_once "../config/db.php"; // Make sure this file sets up $pdo (PDO connection)

$errors = []; // initialize errors array

// Get event ID from POST or GET
$event_id = $_POST['event_id'] ?? $_GET['id'] ?? null;
if (!$event_id) {
    die("No event ID provided.");
}

// Fetch existing event
$stmt = $pdo->prepare("SELECT * FROM events WHERE id = ?");
$stmt->execute([$event_id]);
$event = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$event) {
    die("Event not found.");
}

// Handle Delete
if (isset($_POST['delete'])) {
    $stmt = $pdo->prepare("DELETE FROM events WHERE id = ?");
    if ($stmt->execute([$event_id])) {
        header("Location: /Monovent/index.php?msg=deleted");
        exit;
    } else {
        die("Failed to delete event.");
    }
}

// Handle Save / Update
if (isset($_POST['save'])) {
    // Clean inputs
    $name = trim($_POST['event_name'] ?? '');
    $description = trim($_POST['event_description'] ?? '');
    $date = $_POST['event_date'] ?? '';
    $time = $_POST['event_time'] ?? '';
    $location = trim($_POST['event_location'] ?? '');
    $email = trim($_POST['contact_email'] ?? '');
    $phone = trim($_POST['contact_phone'] ?? '');
    $linkedin_url = trim($_POST['linkedin_url'] ?? '');
    $instagram_url = trim($_POST['instagram_url'] ?? '');

    // Validate inputs
    if (!$name) $errors[] = "Event name is required.";
    if (!$description) $errors[] = "Description is required.";
    if (!$date) $errors[] = "Date is required.";
    if (!$time) $errors[] = "Time is required.";
    if (!$location) $errors[] = "Location is required.";
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = "Valid email is required.";
    if (!$phone) $errors[] = "Phone number is required.";

    // Validate date is in the past
    if ($date) {
        $event_date = new DateTime($date);
        $today = new DateTime();
        $today->setTime(0, 0, 0); // Set to start of day
        
        if ($event_date > $today) {
            $errors[] = "Event date must be in the past.";
        }
    }

    // Handle image upload
    $image_url = $event['image_url'] ?? null; // keep current image by default
    if (isset($_FILES['event_image']) && $_FILES['event_image']['error'] === UPLOAD_ERR_OK) {
        $ext = pathinfo($_FILES['event_image']['name'], PATHINFO_EXTENSION);
        $allowed = ['jpg','jpeg','png','gif'];
        if (!in_array(strtolower($ext), $allowed)) {
            $errors[] = "Only JPG, PNG, GIF images are allowed.";
        } else {
            // Create directory if it doesn't exist
            $upload_dir = "../uploads/events/";
            if (!is_dir($upload_dir)) {
                if (!mkdir($upload_dir, 0755, true)) {
                    $errors[] = "Failed to create upload directory.";
                }
            }

            if (empty($errors) || !in_array("Failed to create upload directory.", $errors)) {
                $new_image_name = uniqid("event_") . "." . strtolower($ext);
                $destination = $upload_dir . $new_image_name;

                if (!move_uploaded_file($_FILES['event_image']['tmp_name'], $destination)) {
                    $errors[] = "Failed to upload image.";
                } else {
                    $image_url = "uploads/events/" . $new_image_name;
                }
            }
        }
    }

    // If no errors, update DB
    if (empty($errors)) {
        $sql = "UPDATE events SET 
                    name = ?, 
                    description = ?, 
                    date = ?, 
                    time = ?, 
                    location = ?, 
                    contact_email = ?, 
                    contact_phone = ?,
                    linkedin_url = ?,
                    instagram_url = ?,
                    image_url = ?
                WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $params = [$name, $description, $date, $time, $location, $email, $phone, $linkedin_url, $instagram_url, $image_url, $event_id];

        if ($stmt->execute($params)) {
            header("Location: /Monovent/html/user_profile.php");
            exit;
        } else {
            $errors[] = "Failed to update event.";
        }
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="/Monovent/css/edit-history.css?v=<?php echo time(); ?>">
    <title>Edit Event</title>
</head>
<body>
    <div class="container">
        <h1>Edit Event</h1>

        <?php if (!empty($errors)): ?>
            <ul style="color:red;">
                <?php foreach($errors as $err): ?>
                    <li><?php echo htmlspecialchars($err); ?></li>
                <?php endforeach; ?>
            </ul>
        <?php endif; ?>

        <form action="edit-history.php" method="POST" enctype="multipart/form-data">
            <input type="hidden" name="event_id" value="<?php echo htmlspecialchars($event_id); ?>">

            <p>
                <label>Event Name:</label>
                <input type="text" name="event_name" value="<?php echo htmlspecialchars($event['name'] ?? ''); ?>" required>
            </p>

            <p>
                <label>Description:</label>
                <textarea name="event_description" required><?php echo htmlspecialchars($event['description'] ?? ''); ?></textarea>
            </p>

            <p>
                <label>Date:</label>
                <input type="date" name="event_date" value="<?php echo htmlspecialchars($event['date'] ?? ''); ?>" max="<?php echo date('Y-m-d'); ?>" required>
            </p>

            <p>
                <label>Time:</label>
                <input type="time" name="event_time" value="<?php echo htmlspecialchars($event['time'] ?? ''); ?>" required>
            </p>

            <p>
                <label>Location:</label>
                <input type="text" name="event_location" value="<?php echo htmlspecialchars($event['location'] ?? ''); ?>" required>
            </p>

            <p>
                <label>Image:</label>
                <input type="file" name="event_image">
                <?php if(!empty($event['image_url'])): ?>
                    <div style="margin-top: 10px; color: rgba(255, 255, 255, 0.8); font-size: 0.95rem;">Current:</div>
                    <img src="/Monovent/<?php echo htmlspecialchars($event['image_url']); ?>" class="eventimage" alt="Event image">
                <?php endif; ?>
            </p>

            <p>
                <label>Email:</label>
                <input type="email" name="contact_email" value="<?php echo htmlspecialchars($event['contact_email'] ?? ''); ?>" required>
            </p>

            <p>
                <label>Phone:</label>
                <input type="tel" name="contact_phone" value="<?php echo htmlspecialchars($event['contact_phone'] ?? ''); ?>" required>
            </p>

            <p>
                <label>LinkedIn:</label>
                <input type="url" name="linkedin_url" value="<?php echo htmlspecialchars($event['linkedin_url'] ?? ''); ?>">
            </p>

            <p>
                <label>Instagram:</label>
                <input type="url" name="instagram_url" value="<?php echo htmlspecialchars($event['instagram_url'] ?? ''); ?>">
            </p>

            <div class="button-section">
                <button type="submit" name="save">Save Changes</button>
                <button type="submit" name="delete" onclick="return confirm('Are you sure you want to delete this event?');">Delete Event</button>
            </div>
        </form>
    </div>
</body>
</html>