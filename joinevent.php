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
    /*
    if (empty($experience) || empty($motivation) || empty($attendance) || empty($selected_roles)) {
        $_SESSION['join_error'] = "You should fill all the form.";
        header("Location: joinevent.php?event_id=$event_id");
        exit();
    }

    if (!in_array($attendance, ['Yes', 'Maybe', 'No'])) {
        $_SESSION['join_error'] = "Invalid attendance option.";
        header("Location: joinevent.php?event_id=$event_id");
        exit();
    }
        */



    $validation_error = '';
if (empty($experience) || empty($motivation) || empty($attendance) || empty($selected_roles)) {
    $validation_error = "You should fill all the form.";
} elseif (!in_array($attendance, ['Yes', 'Maybe', 'No'])) {
    $validation_error = "Invalid attendance option.";
}

if ($validation_error) {
    // Stay on page - DO NOT redirect
} else {
    // ... [keep your existing try/catch block] ...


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

        $_SESSION['success'] = "Successfully joined the event!";
        //header("Location: joinevent.php?event_id=" . $event_id);
        header("Location: /Monovent/index.php#exploreevent"); 
        exit();
    } catch (Exception $e) {
        $pdo->rollback();
        $_SESSION['join_error'] = "Submission failed. Please try again.";
        header("Location: joinevent.php?event_id=$event_id");
        exit();
    }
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
    <style>
        .alert {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 10000;
            text-align: center;
            padding: 20px 0px;
            font-size: 16px;
            font-weight: bold;
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
            margin: 100px;
        }
        
        .alert-error {
            background-color: #f44336;
            color: white;
        }
        
        .alert-success {
            background-color: #4CAF50;
            color: white;
        }
    </style>
</head>

<body>

<?php if (!empty($validation_error)): ?>
<div class="alert alert-error">
    <?= htmlspecialchars($validation_error) ?>
</div>
<?php endif; ?>

    <?php if (!empty($_SESSION['join_error'])): ?>
        <div class="alert alert-error">
            <?= htmlspecialchars($_SESSION['join_error']) ?>
        </div>
        <?php unset($_SESSION['join_error']); ?>
    <?php endif; ?>

    <?php if (!empty($_SESSION['join_success'])): ?>
        <div class="alert alert-success">
            <?= htmlspecialchars($_SESSION['join_success']) ?>
        </div>
        <?php unset($_SESSION['join_success']); ?>
    <?php endif; ?>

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
                <textarea id="experience" rows="4" maxlength="1000" name="experience" ><?= htmlspecialchars($_POST['experience'] ?? '') ?></textarea>
            </div>

            <div>
                <label for="motivation">Your motivation for joining</label>
                <textarea id="motivation" rows="4" maxlength="1000" name="motivation"><?= htmlspecialchars($_POST['motivation'] ?? '') ?></textarea>
            </div>

            <div id="AvailableRoles" name="AvailableRoles">
                <label>Choose roles you think they suit you for this event</label>
                <?php if ($roles): ?>
                    <?php foreach ($roles as $role): ?>
                        <div class="role-checkbox">
                            <!--
                            <input type="checkbox" 
                                   name="selected_roles[]" 
                                   value="<?= $role['id'] ?>" 
                                   id="role-<?= $role['id'] ?>">
                            <label for="role-<?= $role['id'] ?>">
                                <strong><?= htmlspecialchars($role['name']) ?></strong> - <?= htmlspecialchars($role['type']) ?>
                            </label>
                    -->
                              <input type="checkbox" name="selected_roles[]" value="<?= $role['id'] ?>"
         id="role-<?= $role['id'] ?>"
         <?= (isset($_POST['selected_roles']) && in_array($role['id'], $_POST['selected_roles'])) ? 'checked' : '' ?>>
  <label for="role-<?= $role['id'] ?>">
    <strong><?= htmlspecialchars($role['name']) ?></strong> - <?= htmlspecialchars($role['type']) ?>
  </label>
                        </div>
                    <?php endforeach; ?>
                <?php else: ?>
                    <p>No roles available for this event.</p>
                <?php endif; ?>
            </div>

            <div id="attendance">
                <label>Can you attend a meeting before the event?</label>
                <!--
                <label>
                    <input type="radio" name="attendance" value="Yes"> Yes
                </label>
                <label>
                    <input type="radio" name="attendance" value="Maybe"> Maybe
                </label>
                <label>
                    <input type="radio" name="attendance" value="No"> No
                </label>
                -->

                <label>
  <input type="radio" name="attendance" value="Yes" 
         <?= (isset($_POST['attendance']) && $_POST['attendance'] === 'Yes') ? 'checked' : '' ?>>
  Yes
</label>


<label>
  <input type="radio" name="attendance" value="Maybe" 
         <?= (isset($_POST['attendance']) && $_POST['attendance'] === 'Maybe') ? 'checked' : '' ?>>
  Maybe
</label>


<label>
  <input type="radio" name="attendance" value="No" 
         <?= (isset($_POST['attendance']) && $_POST['attendance'] === 'No') ? 'checked' : '' ?>>
  No
</label>
            </div>

            <div id="add-comments">
                <label for="comment">Additional comments</label>
                <textarea id="comment" rows="3" maxlength="500" name="comment"><?= htmlspecialchars($_POST['comment'] ?? '') ?></textarea>
            </div>

            <div class="form-buttons">
                <button type="submit" class="submit">Submit</button>
                <button type="button" id="cancel-join" class="cancel">Cancel</button>
                <small></small>
            </div>
        </form>
    </section>

    <footer>
        <p>&copy; 2025 Monovent. All rights reserved.</p>
    </footer>

    <script>
        // Auto-hide alerts after 3 seconds
        setTimeout(function() {
            const alerts = document.querySelectorAll('.alert');
            alerts.forEach(function(alert) {
                alert.style.transition = 'opacity 0.5s';
                alert.style.opacity = '0';
                setTimeout(function() {
                    alert.remove();
                }, 500);
            });
        }, 3000);
    </script>
    
    <script src="/Monovent/js/join2.js"></script>
</body>

</html>