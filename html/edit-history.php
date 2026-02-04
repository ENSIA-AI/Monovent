<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Edit Event</title>
    <link rel="stylesheet" href="/Monovent/css/add.css">
</head>

<body>

<header>
    <h1>MONOVENT</h1>
</header>

<section id="addevent">
    <h1>Edit your event</h1>

    <?php foreach ($errors as $e): ?>
        <p style="color:red"><?= $e ?></p>
    <?php endforeach; ?>

    <form id="addeventform" method="post" enctype="multipart/form-data">

        <div>
            <label>Event name</label>
            <input type="text" id="Eventname" name="Eventname"
                   value="<?= htmlspecialchars($event['name']) ?>">
        </div>

        <div>
            <label>Event description</label>
            <textarea id="Eventdiscription" name="Eventdiscription"><?= htmlspecialchars($event['description']) ?></textarea>
        </div>

        <div>
            <label>Event time</label>
            <input type="time" id="Eventtime" name="Eventtime"
                   value="<?= $event['event_time'] ?>">
        </div>

        <div>
            <label>Event date</label>
            <input type="date" id="Eventdate" name="Eventdate"
                   value="<?= $event['event_date'] ?>">
        </div>

        <div>
            <label>Event location</label>
            <input type="url" id="Eventlocation" name="Eventlocation"
                   value="<?= htmlspecialchars($event['location']) ?>">
        </div>

        <div>
            <label>Add roles</label>
            <button type="button" id="addrole-btn">+</button>
            <div id="addrole"></div>
        </div>

        <div>
            <label>Event image</label>
            <input type="file" id="eventimage" name="eventimage">
        </div>

        <div>
            <label>Email</label>
            <input type="email" id="email" name="email"
                   value="<?= htmlspecialchars($event['email']) ?>">
        </div>

        <div>
            <label>Phone</label>
            <input type="text" id="phone" name="phone"
                   value="<?= htmlspecialchars($event['phone']) ?>">
        </div>

        <div>
            <label>LinkedIn</label>
            <input type="url" id="linkedin" name="linkedin"
                   value="<?= htmlspecialchars($event['linkedin']) ?>">
        </div>

        <div>
            <label>Instagram</label>
            <input type="url" id="Instagram" name="Instagram"
                   value="<?= htmlspecialchars($event['instagram']) ?>">
        </div>

        <button type="submit">Save changes</button>
    </form>
</section>

<script>
const existingRoles = <?= json_encode($roles) ?>;
</script>
<script src="/Monovent/js/edit_event.js"></script>

</body>
</html>
