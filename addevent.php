<?php
require_once 'config/db.php';
session_start();

if (!isset($_SESSION['user_id'])) {
    header("Location: /Monovent/html/signin.php");
    exit();
}
$user_id = $_SESSION['user_id'];

$errors = [];
$image_path_for_db = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // validation + database insert

$Eventname = trim($_POST['Eventname']);
$Eventdisc = trim($_POST['Eventdiscription']);
$Eventtime = trim($_POST['Eventtime']);
$Eventdate = trim($_POST['Eventdate']);
$Eventlocation = trim($_POST['Eventlocation']);
$email = trim($_POST['email']);
$phone = trim($_POST['phone']);
$linkedin = trim($_POST['linkedin']);
$Instagram = trim($_POST['Instagram']);

if(empty($Eventname) ||empty($Eventdisc) ||empty($Eventtime) ||empty($Eventdate) ||empty($Eventlocation) ||empty($email) ||empty($phone) ||empty($linkedin) ||empty($Instagram)){
    $errors[] = "you need to fill all the required information"; 
}
//if (strtotime($Eventdate) < strtotime(date('Y-m-d'))) {
//    $errors[] = "Date cannot be in the past.";
//}
if (!empty($Eventdate) && strtotime($Eventdate) < strtotime(date('Y-m-d'))) {
    $errors[] = "Date cannot be in the past.";
}
//if (!preg_match('/^0[5-7][0-9]{8}$/', $phone)) {
//    $errors[] = "Invalid phone number.";
//}
if (!empty($phone) && !preg_match('/^0[5-7][0-9]{8}$/', $phone)) {
    $errors[] = "Invalid phone number.";
}


//////////
//if ($_SERVER['REQUEST_METHOD'] === 'POST') {
//    echo '<pre>';
//    var_dump($_POST['roles']);
//    exit;
//}

/////////////////////////




if ($_SERVER['REQUEST_METHOD'] === 'POST') {
$addedroles = $_POST['roles'] ?? [];
if (empty($addedroles) || !is_array($addedroles)) {
    $errors[] = "At least one role is required.";
} else {
    /*
foreach ($addedroles as $role) {
    var_dump($role);
}
exit;
*/


    foreach ($addedroles as $role) {
        $name = trim($role['name'] ?? '');
        $desc = trim($role['description'] ?? '');
        $type = $role['role-type'] ?? '';

        if (empty($name) || empty($desc) || !in_array($type, ['Paid', 'Volunteer'])) {
            $errors[] = "Each role must have a valid name, description, and type.";
            break;
        }
    }

}
}

$image = $_FILES['eventimage'] ?? null;

if (!$image || $image['error'] !== UPLOAD_ERR_OK) {
    $errors[] = "Please upload a valid image.";
} else {
    $filename = $image['name'];
    $tmp_path = $image['tmp_name'];
    $file_size = $image['size'];
    $file_type = $image['type'];

    // Allow only images
    $allowed_types = ['image/jpeg', 'image/png', 'image/gif'];
    if (!in_array($file_type, $allowed_types)) {
        $errors[] = "Only JPG, PNG, or GIF images allowed.";
    //}
    //elseif ($file_size > 5 * 1024 * 1024) {
    //    $errors[] = "Image must be less than 5MB.";
    } else {
            // ✅ ABSOLUTE filesystem path (inside htdocs)
        $upload_dir = $_SERVER['DOCUMENT_ROOT'] . '/Monovent/img/';

        if (!is_dir($upload_dir)) {
        mkdir($upload_dir, 0777, true);
        }

        $new_filename = uniqid() . '_' . basename($filename);

        // filesystem destination
        $destination = $upload_dir . $new_filename;

        if (move_uploaded_file($tmp_path, $destination)) {
        // ✅ URL path saved to database
        $image_path_for_db = '/Monovent/img/' . $new_filename;
        } else {
        $errors[] = "Failed to save image.";
        }



    /*
        $upload_dir = '/Monovent/img/';
        if (!is_dir($upload_dir)) mkdir($upload_dir, 0777, true);
        
        $new_filename = uniqid() . '_' . basename($filename);
        $destination = $upload_dir . $new_filename;

        if (move_uploaded_file($tmp_path, $destination)) {
            $image_path_for_db = '/Monovent/img/' . $new_filename;
        } else {
            $errors[] = "Failed to save image.";
        }
            */
    }
}
/*
if (!empty($errors)) {
    $_SESSION['errors'] = $errors;
    header("Location: addevent.php");
    exit();
}
    */






if (!empty($errors)) {
    $validation_errors = $errors; // Keep errors in local scope
    // DO NOT redirect - stay on page to repopulate fields
} else {
    // ... [keep your existing try/catch block here] ...


try{
    $stmt = $pdo->prepare("
        INSERT INTO events (
        user_id, name, description, date, time, location,image_url, contact_email, contact_phone, linkedin_url, instagram_url,created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW()) ");

    $stmt->execute([
        $user_id,
        $Eventname,
        $Eventdisc,
        $Eventdate,
        $Eventtime,
        $Eventlocation,
        $image_path_for_db,
        $email,
        $phone,
        $linkedin,
        $Instagram
    ]);
    $event_id = $pdo->lastInsertId();

        foreach ($addedroles as $role) {
        // Insert role (you can allow duplicates — or check if exists later)
        $stmt = $pdo->prepare("
        INSERT INTO roles (name, description, type, created_at)
        VALUES (?, ?, ?, NOW())
        ");
        $stmt->execute([$role['name'], $role['description'], $role['role-type']]);
        $role_id = $pdo->lastInsertId();

        // Link role to event
        $stmt = $pdo->prepare("
            INSERT INTO event_roles (event_id, role_id, created_at)
            VALUES (?, ?, NOW())     ");
        $stmt->execute([$event_id, $role_id]);
    }

    $_SESSION['add-success'] = "Event created successfully!";
    header("Location: addevent.php");
    exit();

} catch (Exception $e){
    error_log("Event creation failed: " . $e->getMessage());
    $_SESSION['add-errors'] = ["Failed to save event. Please try again."];
    header("Location: " . ($_SERVER['HTTP_REFERER'] ?? '../addevent.php'));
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
    <title>Add Event</title>
    <link rel="stylesheet" href="/Monovent/css/add.css">
        <style>
        .alert {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 10000;
            text-align: center;
            padding: 0px 0px;
            font-size: 16px;
            font-weight: bold;
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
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

<?php if (!empty($validation_errors)): ?>
<div class="alert alert-error" style="background-color: #f44336; color: white; text-align: center; padding: 15px; margin: 100px; border-radius: 5px;">
    <?= implode('<br>', array_map('htmlspecialchars', $validation_errors)) ?>
</div>
<?php endif; ?>


           <?php if (!empty($_SESSION['add-errors'])): ?>
    <div class="alert alert-error" style="background-color: #f44336; color: white; text-align: center; padding: 15px; margin: 100px; border-radius: 5px;">
        <?= implode('<br>', array_map('htmlspecialchars', $_SESSION['add-errors'])) ?>
    </div>
    <?php unset($_SESSION['add-errors']); ?>
<?php endif; ?>

<?php if (!empty($_SESSION['add-success'])): ?>
    <div class="alert alert-success" style="background-color: #4CAF50; color: white; text-align: center; padding: 15px; margin: 100px; border-radius: 5px;">
        <?= htmlspecialchars($_SESSION['add-success']) ?>
    </div>
    <?php unset($_SESSION['add-success']); ?>
<?php endif; ?>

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


 

    <section id="addevent">
        <h1>Add your event</h1>
        <form id="addeventform" method="post" enctype="multipart/form-data">
            <div>
                <label for="Eventname">Event name</label>
                <input type="text" id="Eventname" name="Eventname" value="<?= htmlspecialchars($_POST['Eventname'] ?? '') ?>"  maxlength="50" >
            </div>
            <div>
                <label for="Eventdiscription">Event discription</label>
                <textarea id="Eventdiscription" name="Eventdiscription" ><?= htmlspecialchars($_POST['Eventdiscription'] ?? '') ?></textarea>
            </div>
            <div>
                <label for="Eventtime">Event time</label>
                <input type="time" id="Eventtime" name="Eventtime" value="<?= htmlspecialchars($_POST['Eventtime'] ?? '') ?>">
            </div>
            <div>
                <label for="Eventdate">Event date</label>
                <input type="date" id="Eventdate" name="Eventdate" value="<?= htmlspecialchars($_POST['Eventdate'] ?? '') ?>">
            </div>
            <div>
                <label for="Eventlocation">Event location</label>
                <input type="url" id="Eventlocation" name="Eventlocation"  value="<?= htmlspecialchars($_POST['Eventlocation'] ?? '') ?>">
            </div>
            <div>
                <label for="addrole-btn">Add roles</label>
                <button type="button" id="addrole-btn" name="addrole-btn">+</button>
                <div id="addrole" name="addrole">
                    <p>Roles</p>
                    <!--
                    <div class="role-card" data-id="newRole.id">
                    <p>Role Name</p>
                    <button type="button" class="remove-role">x</button>
                    </div>
                    -->
                </div>
            </div>
            <div>
                <label for="eventimage">Event image</label>
                <input type="file" id="eventimage" name="eventimage" accept="image/*">
            </div>
            <div>
                <label for="email">email</label>
                <input type="email" id="email" name="email" value="<?= htmlspecialchars($_POST['email'] ?? '') ?>">
            </div>
            <div>
                <label for="phone">phone</label>
                <input type="text" id="phone" name="phone" value="<?= htmlspecialchars($_POST['phone'] ?? '') ?>">
            </div>
            <div>
                <label for="linkedin">linkedin</label>
                <input type="url" id="linkedin" name="linkedin" value="<?= htmlspecialchars($_POST['linkedin'] ?? '') ?>">
            </div>
            <div>
                <label for="Instagram">Instagram</label>
                <input type="url" id="Instagram" name="Instagram" value="<?= htmlspecialchars($_POST['Instagram'] ?? '') ?>">
            </div>

            <div class="form-buttons">
                <button type="submit" class="submit" id="submit-main" name="submit-main">Submit</button>
                <button type="button" id="cancel-main" name="cancel-main" class="cancel">Cancel</button>
                <small></small>
            </div>
        </form>
    </section>


    <!-- it  appears when the user click on + button -->

    <div id="addrole-popup" name="addrole-popup" class="rolebox-popup">
        <h2>Add role</h2>

        <div class="rolecontent">
            
            <label>role name</label>
            <input type="text" id="rolename" name="name">

            <label>role description</label>
            <textarea id="roledescription" name="description"></textarea>

            <div class="paiment">
                <label>
                    <input type="radio" name="role-type" value="Paid">
                    Paid
                </label>

                <label>
                    <input type="radio" name="role-type" value="Volunteer">
                    Volunteer
                </label>
            </div>

            <div class="popup-buttons">
                <button type="button" id="saverole" name="saverole" class="submit">add</button>
                <button type="button" id="cancelrole" name="cancelrole" class="cancel">Cancel</button>
            </div>
        </div>
    </div>


















    <footer>
        <p>&copy; 2025 Monovent. All rights reserved.</p>
    </footer>
    <script src="/Monovent/js/add2.js"></script>
</body>


</html>