<?php
session_start();
require 'config/db.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'error', 'message' => 'Not authenticated']);
    exit;
}

$userId = $_SESSION['user_id'];
header('Content-Type: application/json');

$errors = [];
// Debug: Log all incoming data
error_log("=== UPDATE PROFILE REQUEST ===");
error_log("POST data: " . print_r($_POST, true));
error_log("FILES data: " . print_r($_FILES, true));
error_log("User ID: " . $userId);
try {
    // Collect POST data
    $fullName = trim($_POST['full_name'] ?? '');
    $phone = trim($_POST['phone'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $dob = trim($_POST['date_of_birth'] ?? '');
    $gender = $_POST['gender'] ?? '';
    $availability = $_POST['availability'] ?? '';
    $age = trim($_POST['age'] ?? '');
    $location = trim($_POST['location'] ?? '');
    $experience = trim($_POST['years_of_experience'] ?? '');
    $about = trim($_POST['about'] ?? '');
    $university = trim($_POST['university'] ?? '');
    $qualifications = trim($_POST['qualifications'] ?? '');

    // Social media
    $github = trim($_POST['github'] ?? '');
    $twitter = trim($_POST['twitter'] ?? '');
    $instagram = trim($_POST['instagram'] ?? '');
    $linkedin = trim($_POST['linkedin'] ?? '');
    $facebook = trim($_POST['facebook'] ?? '');
    $pinterest = trim($_POST['pinterest'] ?? '');

    // Skills and Languages
    $skills = $_POST['skills'] ?? [];
    $languages = $_POST['languages'] ?? [];

    // ======================
    // YOUR VALIDATION RULES (from edit-profile.php)
    // ======================

    // Full Name
    if (empty($fullName)) {
        $errors[] = "Full name is required";
    }

    // Phone
    if (empty($phone)) {
        $errors[] = "Phone number is required";
    } elseif (!preg_match('/^(05|06|07)\d{8}$/', $phone)) {
        $errors[] = "Phone number must start with 05, 06, or 07 and contain exactly 10 digits";
    }

    // Email
    if (empty($email)) {
        $errors[] = "Email is required";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Invalid email address";
    } else {
        // Check if email exists for another user
        $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ? AND id != ?");
        $stmt->execute([$email, $userId]);
        if ($stmt->fetch()) {
            $errors[] = "Email already in use by another account";
        }
    }

    // Age (if provided via form)
    if (!empty($age) && (!is_numeric($age) || $age < 16 || $age > 120)) {
        $errors[] = "Age must be a number between 16 and 120";
    }

    // Date of Birth
    if (!empty($dob)) {
        $dobDate = DateTime::createFromFormat('Y-m-d', $dob);
        $today = new DateTime();
        $minDate = (new DateTime())->modify('-120 years');
        $maxDate = (new DateTime())->modify('-16 years');

        if (!$dobDate) {
            $errors[] = "Invalid date of birth format";
        } elseif ($dobDate > $today) {
            $errors[] = "Date of birth cannot be in the future";
        } elseif ($dobDate < $minDate) {
            $errors[] = "Date of birth seems too far in the past";
        } elseif ($dobDate > $maxDate) {
            $errors[] = "You must be at least 16 years old";
        }
    }
    if (empty($dob)) {
        $errors[] = "Date of birth is required";
    }

    // Experience
    if (!empty($experience) && (!is_numeric($experience) || $experience < 0 || $experience > 60)) {
        $errors[] = "Years experience must be a number between 0 and 60";
    }

    // URLs
    $urlFields = [
        'GitHub' => $github,
        'Twitter' => $twitter,
        'Instagram' => $instagram,
        'LinkedIn' => $linkedin,
        'Facebook' => $facebook,
        'Pinterest' => $pinterest
    ];
    foreach ($urlFields as $name => $url) {
        if (!empty($url) && !filter_var($url, FILTER_VALIDATE_URL)) {
            $errors[] = "$name URL is invalid";
        }
    }

    // If there are validation errors, return them
    if (!empty($errors)) {
        echo json_encode(['status' => 'error', 'message' => implode(', ', $errors)]);
        exit;
    }
    // ======================
    // PROFILE PICTURE UPLOAD - SIMPLE SOLUTION
    // ======================
    $profilePicturePath = null;

    if (!empty($_FILES['profile_picture']['name']) && $_FILES['profile_picture']['error'] === UPLOAD_ERR_OK) {
        // Use your existing img folder
        $folder = 'img/';  // Relative to Monovent root

        // Validate file
        $allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        $fileType = mime_content_type($_FILES['profile_picture']['tmp_name']);
        $maxSize = 5 * 1024 * 1024; // 5MB

        if (!in_array($fileType, $allowedTypes)) {
            echo json_encode(['status' => 'error', 'message' => 'Invalid file type. Only JPG, PNG, GIF, and WebP are allowed.']);
            exit;
        }

        if ($_FILES['profile_picture']['size'] > $maxSize) {
            echo json_encode(['status' => 'error', 'message' => 'File too large. Maximum size is 5MB.']);
            exit;
        }

        // Generate unique filename
        $fileExt = pathinfo($_FILES['profile_picture']['name'], PATHINFO_EXTENSION);
        $fileName = 'profile_' . $userId . '_' . time() . '.' . $fileExt;
        $targetPath = $folder . $fileName;

        error_log("Attempting to save to: $targetPath");

        if (move_uploaded_file($_FILES['profile_picture']['tmp_name'], $targetPath)) {
            $profilePicturePath = $targetPath; // Store as 'img/profile_123_1234567890.jpg'
            error_log("File saved successfully! Path in DB: $profilePicturePath");

            // Delete old profile picture if exists and not default
            $stmt = $pdo->prepare("SELECT profile_photo FROM users WHERE id = ?");
            $stmt->execute([$userId]);
            $oldPhoto = $stmt->fetchColumn();

            if ($oldPhoto && $oldPhoto !== 'default.jpg' && $oldPhoto !== 'photo_profile_main.jpg') {
                if (file_exists($oldPhoto)) {
                    unlink($oldPhoto);
                }
            }
        } else {
            error_log("Failed to move uploaded file! Error: " . $_FILES['profile_picture']['error']);
        }
    }
    // ======================
    // UPDATE USERS TABLE
    // ======================
    // NOTE: You have mismatched column names! Let's fix them:
    // Your form has: github, twitter, instagram, linkedin, facebook, pinterest
    // Your DB has: github_url, twit_url, instagram_url, linkedin_url, fb_url, pin_url

    $sql = "UPDATE users SET 
                full_name = :full_name,
                phone = :phone,
                email = :email,
                date_of_birth = :dob,
                gender = :gender,
                availability = :availability,
                location = :location,
                years_of_experience = :experience,
                about = :about,
                university = :university,
                qualifications = :qualifications,
                github_url = :github_url,
                twit_url = :twit_url,
                instagram_url = :instagram_url,
                linkedin_url = :linkedin_url,
                fb_url = :fb_url,
                pin_url = :pin_url";

    if ($profilePicturePath) {
        $sql .= ", profile_photo = :profile_photo";
    }

    $sql .= " WHERE id = :id";

    $stmt = $pdo->prepare($sql);

    $params = [
        ':full_name' => $fullName,
        ':phone' => $phone,
        ':email' => $email,
        ':dob' => $dob ?: null,
        ':gender' => $gender,
        ':availability' => $availability,
        ':location' => $location,
        ':experience' => $experience ? (int)$experience : null,
        ':about' => $about,
        ':university' => $university,
        ':qualifications' => $qualifications,
        ':github_url' => $github,
        ':twit_url' => $twitter,
        ':instagram_url' => $instagram,
        ':linkedin_url' => $linkedin,
        ':fb_url' => $facebook,
        ':pin_url' => $pinterest,
        ':id' => $userId
    ];

    if ($profilePicturePath) {
        $params[':profile_photo'] = $profilePicturePath;
    }

    $stmt->execute($params);

    // ======================
    // UPDATE SKILLS
    // ======================
    // Delete existing skills
    $stmt = $pdo->prepare("DELETE FROM user_skills WHERE user_id = ?");
    $stmt->execute([$userId]);

    // Insert new skills
    if (!empty($skills) && is_array($skills)) {
        $skillStmt = $pdo->prepare("INSERT INTO user_skills (user_id, skill_id) VALUES (?, ?)");

        foreach ($skills as $skillData) {
            if (is_numeric($skillData)) {
                // It's already a skill ID
                $skillStmt->execute([$userId, (int)$skillData]);
            } else {
                // It's a skill name - check if it exists in skills table
                $skillName = trim($skillData);

                // First, try to find the skill by name
                $findSkill = $pdo->prepare("SELECT id FROM skills WHERE name = ?");
                $findSkill->execute([$skillName]);
                $existingSkill = $findSkill->fetch();

                if ($existingSkill) {
                    // Use existing skill ID
                    $skillStmt->execute([$userId, $existingSkill['id']]);
                } else {
                    // Insert new skill
                    $insertSkill = $pdo->prepare("INSERT INTO skills (name) VALUES (?)");
                    $insertSkill->execute([$skillName]);
                    $newSkillId = $pdo->lastInsertId();

                    // Link to user
                    $skillStmt->execute([$userId, $newSkillId]);
                }
            }
        }
    }

    // ======================
    // UPDATE LANGUAGES
    // ======================
    // Delete existing languages
    $stmt = $pdo->prepare("DELETE FROM user_languages WHERE user_id = ?");
    $stmt->execute([$userId]);

    // Insert new languages
    if (!empty($languages) && is_array($languages)) {
        $langStmt = $pdo->prepare("INSERT INTO user_languages (user_id, language_id) VALUES (?, ?)");
        $validLangStmt = $pdo->prepare("SELECT id FROM languages WHERE id = ?");
        $langStmt = $pdo->prepare("INSERT INTO user_languages (user_id, language_id) VALUES (?, ?)");

        foreach ($languages as $langId) {
            if (!is_numeric($langId)) continue;

            $validLangStmt->execute([$langId]);
            if ($validLangStmt->fetchColumn()) {
                $langStmt->execute([$userId, $langId]);
            }
        }
    }

    echo json_encode([
        'status' => 'success',
        'message' => 'Profile updated successfully',
        'profile_photo' => $profilePicturePath
    ]);
} catch (PDOException $e) {
    error_log("Database error: " . $e->getMessage());
    echo json_encode([
        'status' => 'error',
        'message' => 'Database error: ' . $e->getMessage()
    ]);
}
