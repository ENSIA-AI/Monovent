<?php
// Database connection

$host = "localhost"; // XAMPP MySQL server
$db   = "monovent_db"; // Database you imported
$user = "root"; // XAMPP default MySQL user
$pass = "";     // XAMPP default password is empty

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$db;charset=utf8mb4",
        $user,
        $pass,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION] // Show errors
    );
} catch (PDOException $e) {
    die("Database connection failed: " . $e->getMessage());
}
