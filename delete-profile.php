<?php
session_start();
require 'config/db.php';

header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'error', 'message' => 'Not authenticated']);
    exit;
}

$userId = $_SESSION['user_id'];

try {
    // Get POST data
    $input = json_decode(file_get_contents('php://input'), true);
    $password = $input['password'] ?? '';
    
    if (empty($password)) {
        echo json_encode(['status' => 'error', 'message' => 'Password is required']);
        exit;
    }
    
    // Get user data for verification
    $stmt = $pdo->prepare("SELECT password_hash, profile_photo FROM users WHERE id = ?");
    $stmt->execute([$userId]);
    $user = $stmt->fetch();
    
    if (!$user) {
        echo json_encode(['status' => 'error', 'message' => 'User not found']);
        exit;
    }
    
    // Verify password
    if (!password_verify($password, $user['password_hash'])) {
        echo json_encode(['status' => 'error', 'message' => 'Incorrect password']);
        exit;
    }
    
    // Delete profile photo if exists and not default
    if (!empty($user['profile_photo']) && $user['profile_photo'] !== 'default.jpg') {
        $photoPath = '../' . $user['profile_photo'];
        if (file_exists($photoPath)) {
            unlink($photoPath);
        }
    }
    
    // Delete user (cascade will handle related tables)
    $stmt = $pdo->prepare("DELETE FROM users WHERE id = ?");
    $stmt->execute([$userId]);
    
    // Destroy session
    session_unset();
    session_destroy();
    
    echo json_encode(['status' => 'success', 'message' => 'Account deleted successfully']);
    
} catch (PDOException $e) {
    error_log("Delete account error: " . $e->getMessage());
    echo json_encode(['status' => 'error', 'message' => 'Failed to delete account. Please try again.']);
}
?>