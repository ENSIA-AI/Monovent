<?php
require_once "../config/db.php";

/* ========= GET EVENT ========= */
if (!isset($_GET['id'])) {
    die("Event ID missing");
}

$event_id = (int) $_GET['id'];

$stmt = $pdo->prepare("SELECT * FROM events WHERE id = ?");
$stmt->execute([$event_id]);
$event = $stmt->fetch();

if (!$event) {
    die("Event not found");
}

$rolesStmt = $pdo->prepare("SELECT * FROM roles WHERE event_id = ?");
$rolesStmt->execute([$event_id]);
$roles = $rolesStmt->fetchAll();

/* ========= UPDATE EVENT ========= */
$errors = [];

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    function clean($v) {
        return htmlspecialchars(trim($v));
    }

    $name        = clean($_POST["Eventname"]);
    $desc        = clean($_POST["Eventdiscription"]);
    $time        = $_POST["Eventtime"];
    $date        = $_POST["Eventdate"];
    $location    = clean($_POST["Eventlocation"]);
    $email       = clean($_POST["email"]);
    $phone       = clean($_POST["phone"]);
    $linkedin    = clean($_POST["linkedin"]);
    $instagram   = clean($_POST["Instagram"]);

    /* ===== VALIDATION (PHP ONLY) ===== */
    if (strlen($name) < 3) $errors[] = "Event name too short";
    if (strlen($desc) < 10) $errors[] = "Description too short";
    if ($date < date("Y-m-d")) $errors[] = "Invalid date";
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = "Invalid email";
    if (!preg_match("/^0[5-7][0-9]{8}$/", $phone)) $errors[] = "Invalid phone";

    if (empty($_POST["roles"]["name"])) {
        $errors[] = "At least one role required";
    }

    if (empty($errors)) {

        /* ===== IMAGE ===== */
        $imageName = $event["image"];
        if (!empty($_FILES["eventimage"]["name"])) {
            $imageName = time() . "_" . $_FILES["eventimage"]["name"];
            move_uploaded_file(
                $_FILES["eventimage"]["tmp_name"],
                "../uploads/" . $imageName
            );
        }

        /* ===== UPDATE EVENT ===== */
        $stmt = $pdo->prepare("
            UPDATE events SET
            name=?, description=?, event_time=?, event_date=?,
            location=?, image=?, email=?, phone=?, linkedin=?, instagram=?
            WHERE id=?
        ");

        $stmt->execute([
            $name, $desc, $time, $date,
            $location, $imageName,
            $email, $phone, $linkedin, $instagram,
            $event_id
        ]);

        /* ===== UPDATE ROLES ===== */
        $pdo->prepare("DELETE FROM roles WHERE event_id=?")->execute([$event_id]);

        foreach ($_POST["roles"]["name"] as $i => $rname) {
            $rdesc = $_POST["roles"]["description"][$i];
            $rtype = $_POST["roles"]["type"][$i];

            $pdo->prepare("
                INSERT INTO roles(event_id, role_name, role_description, role_type)
                VALUES (?, ?, ?, ?)
            ")->execute([$event_id, clean($rname), clean($rdesc), $rtype]);
        }

        header("Location: events.php?updated=1");
        exit;
    }
}
?>
