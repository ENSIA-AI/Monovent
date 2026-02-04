<?php
session_start();

// Make sure the user is logged in
if (!isset($_SESSION['user_id'])) {
    header("Location: login.php");
    exit;
}

$host = "localhost";
$dbname = "monovent_db";
$username = "root";
$password = "";

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Database connection failed: " . $e->getMessage());
}

// Fetch the current user's profile data
$userId = $_SESSION['user_id'];
$stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?");
$stmt->execute([$userId]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

// Handle form submission
$errors = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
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
    $skills = $_POST['skills'] ?? [];
    $university = trim($_POST['university'] ?? '');
    $qualifications = trim($_POST['qualifications'] ?? '');
    $github = trim($_POST['github'] ?? '');
    $twitter = trim($_POST['twitter'] ?? '');
    $instagram = trim($_POST['instagram'] ?? '');
    $linkedin = trim($_POST['linkedin'] ?? '');
    $facebook = trim($_POST['facebook'] ?? '');
    $pinterest = trim($_POST['pinterest'] ?? '');
    $languages = $_POST['languages'] ?? [];

    // ======================
    // Validations
    // ======================

    // Full Name
    if (empty($fullName)) $errors[] = "Full name is required";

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
    }

    // Age
    if (!is_numeric($age) || $age < 16 || $age > 120) {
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

    // If no errors, update database
    if (empty($errors)) {
        try {
            // Update users table
            $stmt = $pdo->prepare("
                UPDATE users SET
                    full_name = ?, phone = ?, email = ?, date_of_birth = ?, gender = ?,
                    availability = ?, age = ?, location = ?, experience = ?, about = ?,
                    university = ?, qualifications = ?, github = ?, twitter = ?, instagram = ?,
                    linkedin = ?, facebook = ?, pinterest = ?
                WHERE id = ?
            ");
            $stmt->execute([
                $fullName,
                $phone,
                $email,
                $dob,
                $gender,
                $availability,
                $age,
                $location,
                $experience,
                $about,
                $university,
                $qualifications,
                $github,
                $twitter,
                $instagram,
                $linkedin,
                $facebook,
                $pinterest,
                $userId
            ]);

            // Update skills
            $pdo->prepare("DELETE FROM user_skills WHERE user_id = ?")->execute([$userId]);
            $skillInsert = $pdo->prepare("INSERT INTO user_skills (user_id, skill_id) VALUES (?, ?)");
            foreach ($skills as $skillId) {
                $skillInsert->execute([$userId, $skillId]);
            }

            // Update languages
            $pdo->prepare("DELETE FROM user_languages WHERE user_id = ?")->execute([$userId]);
            $langInsert = $pdo->prepare("INSERT INTO user_languages (user_id, language_id) VALUES (?, ?)");
            foreach ($languages as $langId) {
                $langInsert->execute([$userId, $langId]);
            }

            // Return success for AJAX
            echo json_encode(['status' => 'success', 'message' => 'Profile updated successfully']);
            exit;
        } catch (PDOException $e) {
            echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
            exit;
        }
    } else {
        // Return errors for AJAX
        echo json_encode(['status' => 'error', 'message' => implode(', ', $errors)]);
        exit;
    }
}


// Calculate age if date of birth exists
$age = null;
if (!empty($user['date_of_birth'])) {
    $dob = new DateTime($user['date_of_birth']);
    $today = new DateTime();
    $age = $today->diff($dob)->y;
}
// Fetch user skills
$skillsStmt = $pdo->prepare("
    SELECT s.id, s.name 
    FROM skills s
    JOIN user_skills us ON us.skill_id = s.id
    WHERE us.user_id = ?
");
$skillsStmt->execute([$userId]);
$userSkills = $skillsStmt->fetchAll(PDO::FETCH_ASSOC);

$all_languages = [
    1 => ['name' => 'English', 'flag' => '🇬🇧'],
    2 => ['name' => 'French',  'flag' => '🇫🇷'],
    3 => ['name' => 'Arabic',  'flag' => '🇩🇿'],
    4 => ['name' => 'Spanish', 'flag' => '🇪🇸'],
    5 => ['name' => 'German',  'flag' => '🇩🇪'],
    6 => ['name' => 'Italian', 'flag' => '🇮🇹'],
    7 => ['name' => 'Portuguese', 'flag' => '🇵🇹'],
    8 => ['name' => 'Chinese', 'flag' => '🇨🇳'],
    9 => ['name' => 'Japanese', 'flag' => '🇯🇵'],
    10 => ['name' => 'Russian', 'flag' => '🇷🇺']
];
// Fetch languages
$stmt = $pdo->prepare("
    SELECT l.name 
    FROM languages l
    JOIN user_languages ul ON l.id = ul.language_id
    WHERE ul.user_id = ?
");
$stmt->execute([$userId]);
$languages = $stmt->fetchAll(PDO::FETCH_COLUMN);

$user_language_ids = [];
foreach ($languages as $langName) {
    foreach ($all_languages as $id => $lang) {
        if ($lang['name'] === $langName) {
            $user_language_ids[] = $id;
        }
    }
}
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <title>Edit Profile - Monovent</title>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="/Monovent/css/style.css">
    <link rel="stylesheet" href="/Monovent/css/edit-profile.css">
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
                <li><a href="/Monovent/html/user_profile.html">profile</a></li>
            </ul>
        </nav>
    </header>

    <div class="edit-profile-container">
        <h1 class="page-title">Edit Profile</h1>
        <form id="editProfileForm"
            method="POST"
            action="../update-profile.php"
            enctype="multipart/form-data">
            <div class="edit-profile-grid">
                <!-- LEFT COLUMN - Profile Photo + General Information -->
                <div class="left-column">
                    <!-- Profile Photo Section -->
                    <div class="profile-photo-section animated-section">
                        <h3>Profile photo</h3>
                        <div class="profile-photo-preview" id="profilePhotoPreview">
                            <img id="profileImage"
                                src="<?= htmlspecialchars($user['profile_photo'] ?? '/Monovent/img/photo_profile_main.jpg') ?>"
                                alt="Profile Photo">
                            <div class="photo-overlay">
                                <i class="fas fa-camera"></i>
                            </div>
                        </div>
                        <div class="photo-actions">
                            <button type="button" class="photo-btn" id="choosePhotoBtn">
                                <i class="fas fa-folder-open"></i>
                                Choose an image
                            </button>
                            <input type="file" id="profileImageInput" name="profile_picture" accept="image/*" style="display: none;">
                        </div>
                    </div>

                    <!-- General Information -->
                    <div class="form-section no-border animated-section">
                        <h2>General information</h2>
                        <div class="form-grid">
                            <div class="form-group">
                                <label>Availability</label>
                                <div class="availability-container">
                                    <select class="form-input availability-select" name="availability">
                                        <option>Full-time (40hr/wk)</option>
                                        <option>Part-time (20hr/wk)</option>
                                        <option>Freelance</option>
                                        <option>Contract</option>
                                        <option>Not available</option>
                                    </select>
                                </div>
                            </div>
                            <div class="form-group">
                                <label>Age</label>
                                <input type="number"
                                    id="ageInput"
                                    class="form-input"
                                    value="<?= $age ?>">
                            </div>
                            <div class="form-group">
                                <label>Location</label>
                                <input type="text" value="<?= htmlspecialchars($user['location'] ?? '') ?>" class="form-input" name="location">
                            </div>
                            <div class="form-group">
                                <label>Years experience</label>
                                <input type="number" value="<?= htmlspecialchars($user['years_of_experience'] ?? '') ?>" class="form-input" name="years_of_experience">
                            </div>
                        </div>
                    </div>
                    <!-- Education & Qualifications Section -->
                    <div class="form-section no-border animated-section">
                        <h2>Education & Qualifications</h2>
                        <div class="form-grid">
                            <div class="form-group">
                                <label>University/Institution</label>
                                <input type="text" value="<?= htmlspecialchars($user['university'] ?? '') ?>" class="form-input" name="university">
                            </div>
                            <div class="form-group">
                                <label>Qualifications/Title</label>
                                <input type="text" value="<?= htmlspecialchars($user['qualifications'] ?? '') ?>" class="form-input"
                                    name="qualifications">
                            </div>
                        </div>
                    </div>
                </div>

                <!-- RIGHT COLUMN - Other Forms -->
                <div class="right-column">
                    <!-- Personal Information -->
                    <div class="form-section no-border animated-section">
                        <h2>Personal Information</h2>
                        <div class="form-grid double">
                            <div class="form-group">
                                <label>Full name</label>
                                <input type="text" name="full_name" value="<?php echo htmlspecialchars($user['full_name']); ?>" class="form-input">
                            </div>
                            <div class="form-group">
                                <label>Phone number</label>
                                <input type="tel" value="<?php echo htmlspecialchars($user['phone']); ?>" class="form-input" name="phone">
                            </div>
                            <div class="form-group">
                                <label>Email address</label>
                                <input type="email" value="<?php echo htmlspecialchars($user['email']); ?>" class="form-input" name="email">
                            </div>
                            <div class="form-group">
                                <label>Date of birth</label>
                                <div class="date-input-container">
                                    <input type="date" value="<?php echo htmlspecialchars($user['date_of_birth']); ?>" class="form-input" name="date_of_birth">
                                    <i class="fas fa-calendar-alt date-icon"></i>
                                </div>
                            </div>
                            <div class="form-group">
                                <label>Gender</label>
                                <div class="gender-selection">
                                    <div class="gender-option" data-value="Male">
                                        <div class="gender-icon">
                                            <i class="fas fa-mars"></i>
                                        </div>
                                        <span>Male</span>
                                    </div>
                                    <div class="gender-option active" data-value="Female">
                                        <div class="gender-icon">
                                            <i class="fas fa-venus"></i>
                                        </div>
                                        <span>Female</span>
                                    </div>
                                </div>
                            </div>
                            <input type="hidden" name="gender" id="genderInput">
                        </div>
                    </div>

                    <!-- About Section -->
                    <div class="form-section no-border animated-section">
                        <h2>About</h2>
                        <textarea class="form-textarea" rows="5" name="about"><?php echo htmlspecialchars($user['about']); ?></textarea>
                    </div>

                    <!-- Skills Section -->
                    <div class="form-section no-border animated-section">
                        <h2>Skills</h2>
                        <div class="skills-container">
                            <?php foreach ($userSkills as $skill): ?>
                                <span class="skill-tag" data-id="<?= $skill['id'] ?>">
                                    <?= htmlspecialchars($skill['name']) ?>
                                    <button class="remove-skill">×</button>
                                </span>
                            <?php endforeach; ?>

                            <div class="add-skill-container">
                                <input type="text" class="skill-input" placeholder="+ add new skill">
                                <button type="button" class="add-skill-btn">Add</button>
                            </div>

                            <!-- Hidden inputs for form submission -->
                            <div id="hidden-skills-inputs"></div>
                        </div>
                    </div>


                    <!-- Languages Section with Enhanced Dropdown -->
                    <div class="form-section no-border animated-section">
                        <h2>Languages</h2>
                        <div class="languages-container">
                            <div class="selected-languages">
                                <?php foreach ($user_language_ids as $lang_id): ?>
                                    <span class="language-tag" data-id="<?= $lang_id ?>">
                                        <span class="language-flag"><?= $all_languages[$lang_id]['flag'] ?></span>
                                        <?= htmlspecialchars($all_languages[$lang_id]['name']) ?>
                                        <button type="button" class="remove-language">×</button>
                                        <input type="hidden" name="languages[]" value="<?= $lang_id ?>">
                                    </span>
                                <?php endforeach; ?>
                            </div>

                            <div class="add-language-container">
                                <div class="language-search-container">
                                    <input type="text" class="language-search-input" placeholder="Search languages...">
                                    <i class="fas fa-search search-icon"></i>
                                </div>
                                <div class="language-dropdown">
                                    <div class="language-option" data-id="3">
                                        <span class="language-flag">🇸🇦</span>
                                        <span class="language-name">Arabic</span>
                                    </div>
                                    <div class="language-option" data-id="1">
                                        <span class="language-flag">🇺🇸</span>
                                        <span class="language-name">English</span>
                                    </div>
                                    <div class="language-option" data-id="2">
                                        <span class="language-flag">🇫🇷</span>
                                        <span class="language-name">French</span>
                                    </div>
                                    <div class="language-option" data-id="4">
                                        <span class="language-flag">🇪🇸</span>
                                        <span class="language-name">Spanish</span>
                                    </div>
                                    <div class="language-option" data-id="5">
                                        <span class="language-flag">🇩🇪</span>
                                        <span class="language-name">German</span>
                                    </div>
                                    <div class="language-option" data-id="8">
                                        <span class="language-flag">🇨🇳</span>
                                        <span class="language-name">Chinese</span>
                                    </div>
                                    <div class="language-option" data-id="9">
                                        <span class="language-flag">🇯🇵</span>
                                        <span class="language-name">Japanese</span>
                                    </div>
                                    <div class="language-option" data-id="10">
                                        <span class="language-flag">🇷🇺</span>
                                        <span class="language-name">Russian</span>
                                    </div>
                                    <div class="language-option" data-id="6">
                                        <span class="language-flag">🇮🇹</span>
                                        <span class="language-name">Italian</span>
                                    </div>
                                    <div class="language-option" data-id="7">
                                        <span class="language-flag">🇵🇹</span>
                                        <span class="language-name">Portuguese</span>
                                    </div>
                                </div>
                                <button type="button" class="add-language-btn">
                                    <i class="fas fa-plus"></i>
                                    Add Language
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Social Media Links Section -->
                    <div class="form-section no-border animated-section">
                        <h2>Social Media Links</h2>
                        <div class="form-grid double">
                            <div class="form-group">
                                <label><i class="fab fa-github"></i> GitHub</label>
                                <input type="url" placeholder="<?= htmlspecialchars($user[' github_url '] ?? '') ?>" class="form-input"
                                    name="github">
                            </div>
                            <div class="form-group">
                                <label><i class="fab fa-twitter"></i> Twitter</label>
                                <input type="url" placeholder="<?= htmlspecialchars($user['twit_url'] ?? '') ?>" class="form-input"
                                    name="twitter">
                            </div>
                            <div class="form-group">
                                <label><i class="fab fa-instagram"></i> Instagram</label>
                                <input type="url" placeholder="<?= htmlspecialchars($user[' instagram_url '] ?? '') ?>" class="form-input"
                                    name="instagram">
                            </div>
                            <div class="form-group">
                                <label><i class="fab fa-linkedin"></i> LinkedIn</label>
                                <input type="url" placeholder="<?= htmlspecialchars($user['linkedin_url '] ?? '') ?>" class="form-input"
                                    name="linkedin">
                            </div>
                            <div class="form-group">
                                <label><i class="fab fa-facebook"></i> Facebook</label>
                                <input type="url" placeholder="<?= htmlspecialchars($user['fb_url'] ?? '') ?>" class="form-input"
                                    name="facebook">
                            </div>
                            <div class="form-group">
                                <label><i class="fab fa-pinterest"></i> Pinterest</label>
                                <input type="url" placeholder="<?= htmlspecialchars($user['pin_url'] ?? '') ?>" class="form-input"
                                    name="pinterest">
                            </div>
                        </div>
                    </div>


                </div>

            </div>

            <div class="action-buttons-container animated-section">


                <!-- Cancel and Save on RIGHT -->
                <div class="action-buttons-container animated-section">
                    <div class="action-buttons-left-group">
                        <button type="button" class="delete-account-btn" id="deleteAccountBtn">
                            <i class="fas fa-trash-alt"></i>
                            Delete Account
                        </button>
                    </div>

                    <div class="action-buttons-right-group">
                        <a href="/Monovent/html/user_profile.php" class="cancel-btn-large">
                            <i class="fas fa-times"></i>
                            Cancel
                        </a>
                        <button type="submit" class="upload-btn-large" id="saveChangesBtn">
                            <i class="fas fa-check"></i>
                            Save Changes
                        </button>
                    </div>
        </form>
    </div>

    </div>

    </div>

    <script src="/Monovent/js/edit-profile.js"></script>
    <script src="/Monovent/js/mobile-menu.js"></script>
</body>

</html>