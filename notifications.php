<?php
require_once 'config/db.php';
session_start();

if (!isset($_SESSION['user_id'])) {
    header("Location: /Monovent/html/signup.php");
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
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Notifications - MONOVENT</title>
    <link rel="stylesheet" href="/Monovent/css/home.css">
    <style>


        #notifications-section {
        padding-top: 120px; 
        width: 1200px;
        margin: 170px 80px 80px 80px;
        padding: 50px 20px; 
    }

    .notification {
        background: rgba(255, 255, 255, 0.08);
        border-radius: 12px;
        padding: 25px;
        margin-bottom: 20px;
        border-left: 4px solid #39aaff;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        width: 100%; 
    }

        .notification:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 15px rgba(0, 0, 0, 0.2);
        }

        .notification p {
            color: #eee;
            margin: 8px 0;
            line-height: 1.5;
        }

        .notification small {
            color: #aaa;
            font-size: 0.9rem;
            display: block;
            margin-top: 10px;
        }

        .actions {
            margin-top: 15px;
            display: flex;
            gap: 15px;
        }

        .actions a {
            padding: 8px 20px;
            border-radius: 10px;
            text-decoration: none;
            font-weight: 600;
            transition: all 0.3s ease;
        }

        .actions a:first-child {
            background: linear-gradient(45deg, #39aaff, #8a63d2);
            color: white;
        }

        .actions a:last-child {
            background: linear-gradient(45deg, #ff6b6b, #d63384);
            color: white;
        }

        .actions a:hover {
            transform: scale(1.05);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }

        .no-notifications {
            text-align: center;
            color: #ccc;
            font-size: 1.2rem;
            padding: 40px;
        }

        .back-link {
            display: inline-block;
            margin-top: 20px;
            color: #39aaff;
            text-decoration: none;
            font-weight: 600;
            transition: color 0.3s ease;
        }

        .back-link:hover {
            color: #ff6b6b;
            transform: scale(1.05);
        }
        .alert {
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10000;
    text-align: center;
    padding: 15px 30px;
    font-size: 16px;
    font-weight: bold;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    min-width: 300px;
}
.alert-error {
    background-color: #f44336;
    color: white;
}
.alert-success {
    background-color: #4CAF50;
    color: white;
}


/* Mobile Responsive Design */
@media screen and (max-width: 600px) {
        body, html {
        padding: 0 20px;
        gap: 30px;
    }
    
    header {
        flex-direction: column;
        gap: 15px;
        padding: 15px;
    }
    
    nav ul {
        flex-wrap: wrap;
        justify-content: center;
        gap: 10px;
    }
    #notifications-section {
        width: 100%;
        margin: 170px 15px 100px 15px;
        padding: 30px 15px;
    }
    
    .notification {
        padding: 20px 15px;
        margin-bottom: 15px;
    }
    
    .notification p {
        font-size: 0.95rem;
        margin: 6px 0;
    }
    
    .notification small {
        font-size: 0.8rem;
    }
    
    .actions {
        flex-direction: column;
        gap: 10px;
    }
    
    .actions a {
        padding: 12px 25px;
        text-align: center;
        width: 100%;
    }
    
    .back-link {
        display: block;
        text-align: center;
        margin-top: 15px;
    }
    
    .alert {
        min-width: 90%;
        padding: 12px 20px;
        font-size: 14px;
    }
    
    section h1 {
        font-size: 1.8rem;
        margin-bottom: 15px;
    }
}
    </style>
</head>
<body>
    
<?php if (!empty($_SESSION['home-success'])): ?>
<div class="alert alert-success">
    <?= htmlspecialchars($_SESSION['home-success']) ?>
</div>
<?php unset($_SESSION['home-success']); ?>
<?php endif; ?>

<?php if (!empty($_SESSION['home-error'])): ?>
<div class="alert alert-error">
    <?= htmlspecialchars($_SESSION['home-error']) ?>
</div>
<?php unset($_SESSION['home-error']); ?>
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

    <section id="notifications-section">
        <h1 style="color: #fff; margin-bottom: 20px; background: linear-gradient(45deg, #fff, #39aaff); background-clip: text; -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
            Notifications
        </h1>

        <?php if ($notifications): ?>
            <?php foreach ($notifications as $notif): ?>
                <div class="notification">
                    <p><?= htmlspecialchars($notif['message']) ?></p>
                    <small><?= $notif['created_at'] ?> • From: <?= htmlspecialchars($notif['actor_name']) ?></small>

                    <?php if ($notif['type'] === 'application'): 
                        $stmt = $pdo->prepare("
                            SELECT a.*, u.full_name as applicant_name, u.id as applicant_id, r.name as role_name, r.type as role_type
                            FROM applications a
                            JOIN users u ON a.user_id = u.id
                            JOIN roles r ON a.role_id = r.id                 
                            WHERE a.id = ?
                        ");
                        $stmt->execute([$notif['related_id']]);
                        $app = $stmt->fetch();
                    ?>

                        <?php if ($app): ?>
                            <div style="margin-top: 15px; padding: 15px; background: rgba(0,0,0,0.2); border-radius: 10px;">
                                <p><strong>Motivation:</strong> <?= htmlspecialchars($app['motivation']) ?></p>
                                <p><strong>Experience:</strong> <?= htmlspecialchars($app['experience_description']) ?></p>
                                <p><strong>Role:</strong> <?= htmlspecialchars($app['role_name']) ?> - <?= htmlspecialchars($app['role_type']) ?></p>
                                <p><strong>Attendance:</strong> <?= htmlspecialchars($app['attendance']) ?></p>
                                <?php if (!empty($app['comments'])): ?>
                                    <p><strong>Comments:</strong> <?= htmlspecialchars($app['comments']) ?></p>
                                <?php endif; ?>
                                <p><a href="/Monovent/html/user_profile.php?id=<?= $app['applicant_id'] ?>" class="back-link" style="font-size: 0.95rem;">View Applicant Profile</a></p>
                            </div>

                            <!-- EDITED: CHECK STATUS BEFORE SHOWING BUTTONS -->
                            <?php if ($app['status'] === 'pending'): ?>
                                <div class="actions">
                                    <a href="accept_application.php?application_id=<?= $notif['related_id'] ?>">Accept</a>
                                    <a href="reject_application.php?application_id=<?= $notif['related_id'] ?>">Reject</a>
                                </div>
                            <?php elseif ($app['status'] === 'accepted'): ?>
                                <p style="color: #6bff6b; margin-top: 15px; font-weight: 600;">✓ You already accepted this application</p>
                            <?php elseif ($app['status'] === 'rejected'): ?>
                                <p style="color: #ff6b6b; margin-top: 15px; font-weight: 600;">✗ You already rejected this application</p>
                            <?php endif; ?>
                        <?php endif; ?>

                    <?php elseif ($notif['type'] === 'acceptance'): ?>
                        <p style="color: #6bff6b; margin-top: 10px;">✓ Your application was accepted!</p>
                    <?php elseif ($notif['type'] === 'rejection'): ?>
                        <p style="color: #ff6b6b; margin-top: 10px;">✗ Your application was rejected.</p>
                    <?php endif; ?>
                </div>
            <?php endforeach; ?>
        <?php else: ?>
            <div class="no-notifications">
                <p>No notifications yet.</p>
            </div>
        <?php endif; ?>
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

</body>
</html>