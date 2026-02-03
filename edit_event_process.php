<?php
// edit-event.php
require_once "../config/db.php"; // make sure this connects $pdo

// Function to sanitize input
function clean($data) {
    return htmlspecialchars(trim($data));
}

// Handle Delete
if (isset($_POST['delete'])) {
    $event_id = (int) ($_POST['event_id'] ?? 0);
    if ($event_id > 0) {
        $stmt = $pdo->prepare("DELETE FROM events WHERE id = ?");
        if ($stmt->execute([$event_id])) {
            header("Location: /Monovent/index.php?msg=deleted");
            exit;
        } else {
            die("Error deleting event.");
        }
    }
}

// Handle Save / Update
if (isset($_POST['save'])) {

    // Validate inputs
    $name = clean($_POST['event_name'] ?? '');
    $description = clean($_POST['event_description'] ?? '');
    $date = $_POST['event_date'] ?? '';
    $time = $_POST['event_time'] ?? '';
    $location = clean($_POST['event_location'] ?? '');
    $email = clean($_POST['contact_email'] ?? '');
    $phone = clean($_POST['contact_phone'] ?? '');
    $linkedin = clean($_POST['contact_linkedin'] ?? '');
    $instagram = clean($_POST['contact_instagram'] ?? '');
    $event_id = (int) ($_POST['event_id'] ?? 0);

    $errors = [];

    if (empty($name)) $errors[] = "Event name is required.";
    if (empty($description)) $errors[] = "Description is required.";
    if (empty($date)) $errors[] = "Date is required.";
    if (empty($time)) $errors[] = "Time is required.";
    if (empty($location)) $errors[] = "Location is required.";
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = "Invalid email.";
    if (empty($phone)) $errors[] = "Phone is required.";

    // Handle image upload
    $image_path = null;
    if (isset($_FILES['event_image']) && $_FILES['event_image']['error'] === UPLOAD_ERR_OK) {
        $ext = pathinfo($_FILES['event_image']['name'], PATHINFO_EXTENSION);
        $allowed = ['jpg', 'jpeg', 'png', 'gif'];
        if (!in_array(strtolower($ext), $allowed)) {
            $errors[] = "Invalid image type. Only JPG, PNG, GIF allowed.";
        } else {
            $image_name = uniqid('event_') . "." . $ext;
            $destination = "../uploads/events/" . $image_name;
            if (!move_uploaded_file($_FILES['event_image']['tmp_name'], $destination)) {
                $errors[] = "Failed to upload image.";
            } else {
                $image_path = "uploads/events/" . $image_name;
            }
        }
    }

    if (!empty($errors)) {
        foreach ($errors as $e) echo "<p style='color:red;'>$e</p>";
        exit;
    }

    // Update event in DB
    $sql = "UPDATE events SET name=?, description=?, date=?, time=?, location=?, contact_email=?, contact_phone=?, contact_linkedin=?, contact_instagram=?";

    $params = [$name, $description, $date, $time, $location, $email, $phone, $linkedin, $instagram];

    if ($image_path) {
        $sql .= ", image=?";
        $params[] = $image_path;
    }

    $sql .= " WHERE id=?";
    $params[] = $event_id;

    $stmt = $pdo->prepare($sql);
    if ($stmt->execute($params)) {
        header("Location: /Monovent/index.php?msg=updated");
        exit;
    } else {
        die("Error updating event.");
    }
}
