<?php
        require_once 'config/db.php';
session_start();
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MONEVENT - home</title>
    <link rel="stylesheet" href="/Monovent/css/home.css">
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
        <?php if (!empty($_SESSION['success'])): ?>
        <div class="alert alert-success">
            <?= htmlspecialchars($_SESSION['success']) ?>
        </div>
        <?php unset($_SESSION['success']); ?>
    <?php endif; ?>

    <?php if (!empty($_SESSION['success'])): ?>
        <div class="alert alert-success">
            <?= htmlspecialchars($_SESSION['success']) ?>
        </div>
        <?php unset($_SESSION['success']); ?>
    <?php endif; ?>

    <?php if (!empty($_SESSION['error'])): ?>
        <div class="alert alert-error">
            <?= htmlspecialchars($_SESSION['error']) ?>
        </div>
        <?php unset($_SESSION['error']); ?>
    <?php endif; ?>

    <header>
        <h1>MONOVENT</h1>
        <nav>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#ourservices">Services</a></li>
                <li><a href="#exploreevent">Events</a></li>
                <li><a href="#aboutus">About</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="/Monovent/html/user_profile.php">profile</a></li>
                <li><a href="notifications.php">Notifications</a></li>
            </ul>
        </nav>
    </header>

    <section id="home">
        <div class="home-content">
        <h3>Empowering Student Events & Collaboration</h3>
        <p>From campus activities to creative services — connect, contribute, and collaborate.</p>
        <h3> Start your journey!</h3>
        <div class=button-container>
        <a href="/Monovent/html/signin.php">sign in</a>
        <a href="/Monovent/html/signup.php">sign up</a>
        </div>
        </div>
        <div class="home-image">
            <img src="/Monovent/img/page1/welcome.png" alt="Welcome image">
        </div>
    </section>

    <section id="ourservices">
        <h1>OUR SERIVES</h1>
        <div>

            <div class="serviceimg">
                <img src="/Monovent/img/page1/checklist.png">
                <p>Create and manage university events, club activities, and campus projects</p>
            </div>

            <div class="serviceimg">
                <img src="/Monovent/img/page1/lamp.png">
                <p>Propose event concepts or collaboration ideas and connect with the right contributors</p>
            </div>

            <div class="serviceimg">
                <img src="/Monovent/img/page1/bag.png">
                <p>Find opportunities to design, film, organize, or assist in university events</p>
            </div>

            <div class="serviceimg">
                <img src="/Monovent/img/page1/hand.png">
                <p>Learn from experienced students and event organizers through guidance and support</p>
            </div>
        </div>
    </section>

    
    <section id="exploreevent">
        <div class="eventlist">
            <div>
                <h1>EXPLORE EVENTS</h1>
                <a href="addevent.php" >Add your event</a>
            </div>

            
        <?php

        $stmt = $pdo->query("SELECT id, name, date, description, image_url FROM events ORDER BY date DESC");
        while ($event = $stmt->fetch()):
        ?>
            <div class="eventcard">
                <img src="<?= htmlspecialchars($event['image_url']) ?>" alt="Event image">
                <h3><?= htmlspecialchars($event['name']) ?></h3>
                <h3><?= htmlspecialchars($event['date']) ?></h3>
                <p><?= htmlspecialchars(substr($event['description'], 0, 100)) ?>...</p>
                <a href="eventdetails.php?event_id=<?= $event['id'] ?>">see details</a>
            </div>
        <?php endwhile; ?>

            <!--
            IT WILL BE ADDED 
            <div class="eventcard">
                <img src="/image/page1/eventimage.jpeg">
                <h3>event title</h3>
                <h3>event date</h3>
                <p>event discription here</p>
                <a href="/html/details.html">see details</a>
            </div>
            -->
        </div>
    </section>

    <section id="aboutus">
        <div>
            <h1>ABOUT US</h1>
            <p>We connect students, clubs, and universities with the services they need to bring their events to life.
                Whether you’re organizing a competition, workshop, or academic gathering, our platform helps you find
                the right talents—from designers and photographers to mentors and project collaborators</p>
        </div>
    </section>

    <section id="contact">
        <div>
            <h1>LETS STAY CONNECTED</h1>
            <div>
                <img src="/Monovent/img/page1/Gmail.png">
                <a href="#">monovent2025@gmail.com</a>
            </div>
            <div>
                <img src="/Monovent/img/page1/phone.png">
                <a href="#">0715484785</a>
            </div>
            <div>
                <img src="/Monovent/img/page1/linkedin.png">
                <a href="#">monovent.algerie</a>
            </div>
        </div>
    </section>


    <footer>
        <p>&copy; 2025 Monovent. All rights reserved.</p>
    </footer>
</body>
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
<!-- <script src="/Monovent/js/home2.js"></script>
        -->
</html>