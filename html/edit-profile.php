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

// Calculate age if date of birth exists
$age = null;
if (!empty($user['date_of_birth'])) {
    $dob = new DateTime($user['date_of_birth']);
    $today = new DateTime();
    $age = $today->diff($dob)->y;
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
        <form id="editProfileForm" enctype="multipart/form-data">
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
                                    value="<?= $age ?>"
                                    readonly>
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
                                    <div class="gender-option" data-value="male">
                                        <div class="gender-icon">
                                            <i class="fas fa-mars"></i>
                                        </div>
                                        <span>Male</span>
                                    </div>
                                    <div class="gender-option active" data-value="female">
                                        <div class="gender-icon">
                                            <i class="fas fa-venus"></i>
                                        </div>
                                        <span>Female</span>
                                    </div>
                                </div>
                            </div>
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
                            <span class="skill-tag">UI <button class="remove-skill">×</button></span>
                            <span class="skill-tag">android <button class="remove-skill">×</button></span>
                            <span class="skill-tag">iOS <button class="remove-skill">×</button></span>
                            <span class="skill-tag">Python <button class="remove-skill">×</button></span>
                            <span class="skill-tag">Sketch <button class="remove-skill">×</button></span>
                            <span class="skill-tag">JavaScript <button class="remove-skill">×</button></span>
                            <span class="skill-tag">C# <button class="remove-skill">×</button></span>
                            <span class="skill-tag">Illustrator <button class="remove-skill">×</button></span>
                            <span class="skill-tag">Linux <button class="remove-skill">×</button></span>
                            <span class="skill-tag">Databases <button class="remove-skill">×</button></span>
                            <div class="add-skill-container">
                                <input type="text" class="skill-input" placeholder="+ add new skill">
                                <button class="add-skill-btn">Add</button>
                            </div>
                        </div>
                    </div>

                    <!-- Languages Section with Enhanced Dropdown -->
                    <div class="form-section no-border animated-section">
                        <h2>Languages</h2>
                        <div class="languages-container">
                            <div class="selected-languages">
                                <span class="language-tag">
                                    <span class="language-flag">🇸🇦</span> Arabic
                                    <button class="remove-language">×</button>
                                </span>
                                <span class="language-tag">
                                    <span class="language-flag">🇺🇸</span> English
                                    <button class="remove-language">×</button>
                                </span>
                                <span class="language-tag">
                                    <span class="language-flag">🇫🇷</span> French
                                    <button class="remove-language">×</button>
                                </span>
                            </div>
                            <div class="add-language-container">
                                <div class="language-search-container">
                                    <input type="text" class="language-search-input" placeholder="Search languages...">
                                    <i class="fas fa-search search-icon"></i>
                                </div>
                                <div class="language-dropdown">
                                    <div class="language-option" data-value="arabic">
                                        <span class="language-flag">🇸🇦</span>
                                        <span class="language-name">Arabic</span>
                                    </div>
                                    <div class="language-option" data-value="english">
                                        <span class="language-flag">🇺🇸</span>
                                        <span class="language-name">English</span>
                                    </div>
                                    <div class="language-option" data-value="french">
                                        <span class="language-flag">🇫🇷</span>
                                        <span class="language-name">French</span>
                                    </div>
                                    <div class="language-option" data-value="spanish">
                                        <span class="language-flag">🇪🇸</span>
                                        <span class="language-name">Spanish</span>
                                    </div>
                                    <div class="language-option" data-value="german">
                                        <span class="language-flag">🇩🇪</span>
                                        <span class="language-name">German</span>
                                    </div>
                                    <div class="language-option" data-value="chinese">
                                        <span class="language-flag">🇨🇳</span>
                                        <span class="language-name">Chinese</span>
                                    </div>
                                    <div class="language-option" data-value="japanese">
                                        <span class="language-flag">🇯🇵</span>
                                        <span class="language-name">Japanese</span>
                                    </div>
                                    <div class="language-option" data-value="russian">
                                        <span class="language-flag">🇷🇺</span>
                                        <span class="language-name">Russian</span>
                                    </div>
                                    <div class="language-option" data-value="italian">
                                        <span class="language-flag">🇮🇹</span>
                                        <span class="language-name">Italian</span>
                                    </div>
                                    <div class="language-option" data-value="portuguese">
                                        <span class="language-flag">🇵🇹</span>
                                        <span class="language-name">Portuguese</span>
                                    </div>
                                </div>
                                <button class="add-language-btn">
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