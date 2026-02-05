<?php
require_once 'config/db.php';
session_start();

if (!isset($_SESSION['user_id'])) {
    header("Location: /Monovent/html/signup.php");
    exit();
}

if (!isset($_GET['event_id']) || !is_numeric($_GET['event_id'])) {
    die("Invalid event.");
}
$event_id = (int)$_GET['event_id'];

// Fetch event to confirm it exists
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

// Handle form submission
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!isset($_SESSION['user_id'])) {
        header("Location: /Monovent/html/signin.php");
        exit();
    }
    $user_id = $_SESSION['user_id'];

    $experience = trim($_POST['experience'] ?? '');
    $motivation = trim($_POST['motivation'] ?? '');
    $attendance = $_POST['attendance'] ?? '';
    $comment = trim($_POST['comment'] ?? '');
    $selected_roles = $_POST['selected_roles'] ?? [];

    // Validate
    if (empty($experience) || empty($motivation) || empty($attendance) || empty($selected_roles)) {
        $_SESSION['error'] = "All fields are required.";
        header("Location: joinevent.php?event_id=$event_id");
        exit();
    }

    if (!in_array($attendance, ['Yes', 'Maybe', 'No'])) {
        $_SESSION['error'] = "Invalid attendance option.";
        header("Location: joinevent.php?event_id=$event_id");
        exit();
    }



try {
    $pdo->beginTransaction();

    foreach ($selected_roles as $role_id) {
        $role_id = (int)$role_id;
        $stmt = $pdo->prepare("SELECT 1 FROM event_roles WHERE event_id = ? AND role_id = ?");
        $stmt->execute([$event_id, $role_id]);
        if (!$stmt->fetch()) continue;

        // Insert application
        $stmt = $pdo->prepare("
            INSERT INTO applications (
                user_id, event_id, role_id,
                experience_description, motivation,
                attendance, comments, status, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', NOW())
        ");
        $stmt->execute([
            $user_id, $event_id, $role_id,
            $experience, $motivation,
            $attendance, $comment
        ]);
        $application_id = $pdo->lastInsertId();

        // Notify event creator
        $stmt = $pdo->prepare("
            SELECT full_name FROM users WHERE id = ?
        ");
        $stmt->execute([$user_id]);
        $applicant_name = $stmt->fetchColumn() ?: 'A user';

        $stmt = $pdo->prepare("
            INSERT INTO notifications (user_id, related_user_id, type, related_id, message)
            VALUES (?, ?, 'application', ?, ?)
        ");
        $event_creator_id = $event['user_id'];
        $message = "{$applicant_name} applied to your event \"{$event['name']}\".";
        $stmt->execute([$event_creator_id, $user_id, $application_id, $message]);
    }

    $pdo->commit();
    $_SESSION['success'] = "Application submitted!";
    header("Location: /Monovent/index.php#exploreevent");
    exit();

} catch (Exception $e) {
    $pdo->rollback();
    $_SESSION['error'] = "Submission failed. Please try again.";
    header("Location: joinevent.php?event_id=$event_id");
    exit();
}
}
?>


<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Join event</title>
    <link rel="stylesheet" href="/Monovent/css/join.css">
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

    <section id="joinevent">
        <h1>Join Event</h1>



        <form id="joineventform" name="joineveventform" method="post" action="">
            <div>
                <label for="experience">Describe your previous experiences</label>
                <textarea id="experience" rows="4" maxlength="1000" name="experience"></textarea>
            </div>

            <div>
                <label for="motivation">Your motivation for joining</label>
                <textarea id="motivation" rows="4" maxlength="1000" name="motivation"></textarea>
            </div>

            <div id="AvailableRoles" name="AvailableRoles">
                <label>Choose roles you think they suit you for this event</label>
                    <?php if ($roles): ?>
                        <?php foreach ($roles as $role): ?>
                        <div class="role-checkbox">
                            <input type="checkbox" 
                            name="selected_roles[]" 
                            value="<?= $role['id'] ?>" 
                            id="role-<?= $role['id'] ?>">
                            <label for="role-<?= $role['id'] ?>">
                            <strong><?= htmlspecialchars($role['name']) ?></strong> - <?= htmlspecialchars($role['type']) ?>
                            </label>
                        </div>
                        <?php endforeach; ?>
                    <?php else: ?>
                    <p>No roles available for this event.</p>
                    <?php endif; ?>

                <!--
                <label>
                    <input type="checkbox" name="role" value="" id="">
                </label>
                -->

            </div>

            <div id="attendance">
                <label>Can you attend a meeting before the event?</label>
                <label>
                    <input type="radio" name="attendance" value="Yes"> Yes
                </label>
                <label>
                    <input type="radio" name="attendance" value="Maybe"> Maybe
                </label>
                <label>
                    <input type="radio" name="attendance" value="No"> No
                </label>
            </div>

            <div id="add-comments">
                <label for="comment">Additional comments</label>
                <textarea id="comment" rows="3" maxlength="500" name="comment"></textarea>
            </div>

            <div class="form-buttons">
                <button type="submit" class="submit">Submit</button>
                <button type="button" id="cancel-join" class="cancel">Cancel</button>
                <small></small>
            </div>


        </form>
    </section>

            <?php if (!empty($_SESSION['error'])): ?>
        <div style="color: red; margin-bottom: 15px;">
        <?= htmlspecialchars($_SESSION['error']) ?>
        </div>
    
        <?php unset($_SESSION['error']); ?>
        <?php endif; ?>

        <?php if (!empty($_SESSION['success'])): ?>
        <div style="color: green; margin-bottom: 15px;">
        <?= htmlspecialchars($_SESSION['success']) ?>
        </div>
        <?php unset($_SESSION['success']); ?>
        <?php endif; ?>


    <footer>
        <p>&copy; 2025 Monovent. All rights reserved.</p>
    </footer>

</body>
<script src="/Monovent/js/join2.js"></script>

</html>