<?php
session_start();
require_once "../config/db.php"; // database connection

if (!isset($_SESSION['user_id'])) {
    header("Location: signup.php");
    exit();
}
/*if (!isset($_SESSION['user_id'])) {
    // TEMPORARY for development only
    $_SESSION['user_id'] = 1;
}*/
$user_id = $_SESSION['user_id'];
// Determine which user profile to show
if (isset($_GET['id'])) {
    // If ?id= is in URL, show that user's profile
    $user_id = intval($_GET['id']);
} elseif (isset($_SESSION['user_id'])) {
    // Otherwise, show the logged-in user's profile
    $user_id = $_SESSION['user_id'];
} else {
    // No user specified and not logged in, redirect or show error
    die("No user specified.");
}
// HANDLE REVIEW SUBMISSION 
/*if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['rating'], $_POST['comment'])) {

    // reviewer: allow self-review OR logged-in user
    $reviewer_id = $_SESSION['user_id'] ?? $user_id;
    $reviewee_id = $user_id;

    $rating  = (int) $_POST['rating'];
    $comment = trim($_POST['comment']);

    if ($rating >= 1 && $rating <= 5 && $comment !== '') {
        $stmt = $pdo->prepare("
            INSERT INTO reviews (reviewer_id, reviewee_id, rating, comment)
            VALUES (?, ?, ?, ?)
        ");
        $stmt->execute([$reviewer_id, $reviewee_id, $rating, $comment]);

        // Prevent duplicate submit
        header("Location: user_profile.php?id=" . $user_id);
        exit;
    }
}
*/

// Fetch user info from database
$stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?");
$stmt->execute([$user_id]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

// Calculate age if date of birth exists
$age = null;
if (!empty($user['date_of_birth'])) {
    $dob = new DateTime($user['date_of_birth']);
    $today = new DateTime();
    $age = $today->diff($dob)->y;
}

// Fetch skills
$stmt = $pdo->prepare("
    SELECT s.name 
    FROM skills s
    JOIN user_skills us ON s.id = us.skill_id
    WHERE us.user_id = ?
");
$stmt->execute([$user_id]);
$skills = $stmt->fetchAll(PDO::FETCH_COLUMN); // gives array of skill names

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
$stmt->execute([$user_id]);
$languages = $stmt->fetchAll(PDO::FETCH_COLUMN);

$user_language_ids = [];
foreach ($languages as $langName) {
    foreach ($all_languages as $id => $lang) {
        if ($lang['name'] === $langName) {
            $user_language_ids[] = $id;
        }
    }
}

// Fetch reviews for this user
$stmt = $pdo->prepare("
SELECT r.id, r.reviewer_id, r.rating, r.comment, r.created_at,
       u.full_name AS reviewer_name
    FROM reviews r
    JOIN users u ON r.reviewer_id = u.id
    WHERE r.reviewee_id = ?
    ORDER BY r.created_at DESC
");
$stmt->execute([$user_id]);
$reviews = $stmt->fetchAll(PDO::FETCH_ASSOC);

// Fetch latest 4 events the user joined WHERE STATUS = 'accepted'
$stmtPortfolio = $pdo->prepare("
    SELECT e.* 
    FROM events e
    JOIN applications a ON e.id = a.event_id
    WHERE a.user_id = ? 
    AND a.status = 'accepted'  -- ONLY ACCEPTED APPLICATIONS
    GROUP BY e.id
    ORDER BY a.created_at DESC
    LIMIT 4
");
$stmtPortfolio->execute([$user_id]);
$recentPortfolio = $stmtPortfolio->fetchAll(PDO::FETCH_ASSOC);

// Fetch latest 4 events the user added
$stmtHistory = $pdo->prepare("
    SELECT * 
    FROM events
    WHERE user_id = ?
    ORDER BY created_at DESC
    LIMIT 4
");
$stmtHistory->execute([$user_id]);
$recentHistory = $stmtHistory->fetchAll(PDO::FETCH_ASSOC);


$defaults = [
    'github_url'    => 'https://github.com/',
    'twit_url'      => 'https://x.com/',
    'instagram_url' => 'https://www.instagram.com/',
    'linkedin_url'  => 'https://www.linkedin.com/',
    'fb_url'        => 'https://www.facebook.com/',
    'pin_url'       => 'https://www.pinterest.com/',
];


?>

<!DOCTYPE html>
<html lang="en">

<head>
    <title>Monovent-user-profile</title>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="/Monovent/css/style.css">
    <link rel="stylesheet" href="/Monovent/css/review-modal.css">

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
                <li><a href="/Monovent/html/user_profile.php">profile</a></li>
                <li><a href="/Monovent/notifications.php">Notifications</a></li>

            </ul>
        </nav>
    </header>

    <div class="profile-card">
        <!-- LEFT SIDE -->
        <div class="profile-left">
            <div class="image-profile">
                <div class="image-profile">
                    <?php
                    // Always use absolute paths starting with /Monovent/
                    $defaultImage = '/Monovent/img/photo_profile_main.jpg';

                    if (!empty($user['profile_photo']) && $user['profile_photo'] !== 'default.jpg') {
                        // Check if path already has /Monovent/
                        if (strpos($user['profile_photo'], '/Monovent/') === 0) {
                            $profilePic = $user['profile_photo'];
                        } else if (strpos($user['profile_photo'], 'img/') === 0) {
                            $profilePic = '/Monovent/' . $user['profile_photo'];
                        } else {
                            $profilePic = '/Monovent/img/' . $user['profile_photo'];
                        }

                        // Verify file exists
                        if (!file_exists($_SERVER['DOCUMENT_ROOT'] . $profilePic)) {
                            $profilePic = $defaultImage;
                        }
                    } else {
                        $profilePic = $defaultImage;
                    }
                    ?>
                    <img class="profile-pic" src="<?= htmlspecialchars($profilePic) ?>" alt="Profile Picture">
                </div>
            </div>
            <div class="user-name">
                <h2 data-field="fullName"><?= htmlspecialchars($user['full_name']) ?></h2>
                <p style="color: #aaaaaa; font-size: 14px;"><?= htmlspecialchars($user['qualifications']) ?></p>
                <p> <img class="university-icon" src="/Monovent/img/icons/university_icon.svg" alt="university"><?= htmlspecialchars($user['university']) ?>
                </p>
                <?php if (isset($_SESSION['user_id']) && $_SESSION['user_id'] == $user_id): ?>
                    <button onclick="location.href='/Monovent/html/edit-profile.php'">Edit</button>
                <?php endif; ?>
            </div>

        </div>

        <!-- DIVIDER -->
        <div class="profile-divider"></div>

        <!-- RIGHT SIDE -->
        <div class="profile-right">
            <!-- In user_profile.php - around line 160-180 -->
            <div class="profile-info">
                <div class="titles">
                    <p>Availability :</p>
                    <p>Age :</p>
                    <p>Location :</p>
                    <p>Years experience :</p>
                </div>

                <div class="details">
                    <p data-field="availability">
                        <?= !empty($user['availability']) ? htmlspecialchars($user['availability']) : '-' ?>
                    </p>
                    <p data-field="age">
                        <?= isset($age) && $age !== null && $age > 0 ? $age : '-' ?>
                    </p>
                    <p data-field="location">
                        <?= !empty($user['location']) ? htmlspecialchars($user['location']) : '-' ?>
                    </p>
                    <p data-field="experience">
                        <?= isset($user['years_of_experience']) && $user['years_of_experience'] !== '' && $user['years_of_experience'] !== null ? htmlspecialchars($user['years_of_experience']) : '-' ?>
                    </p>
                </div>
            </div>

            <div class="socials">

                <a href="<?= htmlspecialchars($user['github_url'] ?: $defaults['github_url']) ?>"
                    target="_blank" class="social-link github-link" data-field="github">
                    <img class="github-icon" src="/Monovent/img/icons/github.svg" alt="github">
                </a>

                <a href="<?= htmlspecialchars($user['twit_url'] ?: $defaults['twit_url']) ?>"
                    target="_blank" class="social-link twitter-link" data-field="twitter">
                    <img class="twitter-icon" src="/Monovent/img/icons/twitter.svg" alt="twitter">
                </a>


                <a href="<?= htmlspecialchars($user['instagram_url'] ?: $defaults['instagram_url']) ?>"
                    target="_blank" class="social-link instagram-link" data-field="instagram">
                    <img class="instagram-icon" src="/Monovent/img/icons/instagram.svg" alt="instagram">
                </a>

                <a href="<?= htmlspecialchars($user['linkedin_url'] ?: $defaults['linkedin_url']) ?>"
                    target="_blank" class="social-link linkedin-link" data-field="linkedin">
                    <img class="linkedin-icon" src="/Monovent/img/icons/linkedin.svg" alt="linkedin">
                </a>

                <a href="<?= htmlspecialchars($user['fb_url'] ?: $defaults['fb_url']) ?>"
                    target="_blank" class="social-link facebook-link" data-field="facebook">
                    <img class="facebook-icon" src="/Monovent/img/icons/facebook.svg" alt="facebook">
                </a>

                <a href="<?= htmlspecialchars($user['pin_url'] ?: $defaults['pin_url']) ?>"
                    target="_blank" class="social-link pinterest-link"
                    data-field="pinterest">
                    <img class="pinterest-icon" src="/Monovent/img/icons/pinterest.svg" alt="pinterest">
                </a>

            </div>



        </div>

    </div>
    <div class="tabs">
        <div class="tab active" data-tab="profile">Profile</div>
        <div class="tab" data-tab="experience">Experience</div>
    </div>



    <!-- === PROFILE TAB === -->
    <div id="profile" class="tab-content active">
        <div class="profile-grid">
            <!-- LEFT COLUMN -->
            <div class="profile-column small">
                <h3>Personal Information</h3>
                <div class="personal-info-flex">
                    <div class="titles-left">
                        <p><img class="phone-icon" src="/Monovent/img/icons/phone.svg"> <strong>Phone:</strong></p>
                        <p> <img class="email-icon" src="/Monovent/img/icons/email.svg"><strong>Email:</strong></p>
                        <p> <img class="DOB-icon" src="/Monovent/img/icons/date-birth.svg"><strong>Date of
                                birth:</strong></p>
                        <p> <img class="Gender-icon" src="/Monovent/img/icons/gender.svg"><strong>Gender:</strong></p>
                    </div>
                    <div class="titles-information-right">
                        <p data-field="phone"><?= htmlspecialchars($user['phone']) ?></p>
                        <p data-field="email"><?= htmlspecialchars($user['email']) ?></p>
                        <p data-field="dob"><?= htmlspecialchars($user['date_of_birth']) ?></p>
                        <p data-field="gender"><?= htmlspecialchars($user['gender']) ?></p>
                    </div>
                </div>


            </div>

            <!-- MIDDLE COLUMN (bigger) -->
            <div class="profile-column large">
                <h3>About</h3>
                <p data-field="about"><?= nl2br(htmlspecialchars($user['about'])) ?>
                </p>
                <hr class="section-devider">
                <h3>Skills</h3>
                <div class="skills" data-field="skills">
                    <?php if (!empty($skills)): ?>
                        <?php foreach ($skills as $skill): ?>
                            <span><?= htmlspecialchars($skill) ?></span>
                        <?php endforeach; ?>
                    <?php else: ?>
                        <span>No skills added</span>
                    <?php endif; ?>
                </div>

                <hr class="section-devider">
                <h3>Languages</h3>
                <div class="lang">

                    <div class="languages-container" data-field="languages">
                        <?php if (!empty($user_language_ids)): ?>
                            <?php foreach ($user_language_ids as $lang_id): ?>
                                <?php if (isset($all_languages[$lang_id])): ?>
                                    <span class="language-item">
                                        <?= $all_languages[$lang_id]['flag'] . ' ' . htmlspecialchars($all_languages[$lang_id]['name']) ?>
                                    </span>
                                <?php endif; ?>
                            <?php endforeach; ?>
                        <?php else: ?>
                            <span>No languages selected</span>
                        <?php endif; ?>
                    </div>


                </div>
            </div>


            <div class="profile-2column small">
                <div>
                    <h3>Rating & Reviews</h3>

                    <!-- Average rating and stars -->
                    <div class="rating-columns">
                        <div class="average-rating">
                            <h2>
                                <?php
                                if (!empty($reviews)) {
                                    $avg = array_sum(array_column($reviews, 'rating')) / count($reviews);
                                    echo number_format($avg, 1);
                                } else {
                                    $avg = 0;
                                    echo "0.0";
                                }
                                ?>
                            </h2>
                        </div>
                        <div class="rating-stars">
                            <p style="margin-bottom: 2px;"><strong>
                                    <?php
                                    $stars = round($avg);
                                    echo str_repeat("★", $stars) . str_repeat("☆", 5 - $stars);
                                    ?>
                                </strong></p>
                            <p style="margin-top: 2px; font-size: 11px; color: #cccccc;">
                                Based on <?= count($reviews) ?> review<?= count($reviews) != 1 ? 's' : '' ?>
                            </p>
                        </div>
                        <div class="review-btn-container">
                            <button class="review-btn">Write Review</button>
                        </div>
                    </div>

                    <!-- Rating bars -->
                    <div class="rating-bars">
                        <?php
                        // Count how many reviews for each star
                        $stars_count = [5 => 0, 4 => 0, 3 => 0, 2 => 0, 1 => 0];
                        foreach ($reviews as $r) {
                            $stars_count[$r['rating']]++;
                        }
                        $total = count($reviews) ?: 1; // avoid division by zero
                        foreach ($stars_count as $s => $count) {
                            $percent = round(($count / $total) * 100);
                            echo '<div class="bar">
                    <span>' . $s . '</span>
                    <div class="bar-fill-background">
                        <div class="bar-fill" data-width="' . $percent . '"></div>
                    </div>
                    <span>' . $percent . '%</span>
                  </div>';
                        }
                        ?>
                    </div>

                    <!-- Individual reviews -->
                    <div class="reviews-list">
                        <?php foreach ($reviews as $rev): ?>
                            <div class="review" data-review-id="<?= $rev['id'] ?>">
                                <div class="review-header">
                                    <div class="reviewer-info">
                                        <p class="reviewer-name"><?= htmlspecialchars($rev['reviewer_name']) ?></p>
                                    </div>
                                    <span class="review-date"><?= date("M d, Y", strtotime($rev['created_at'])) ?></span>
                                </div>
                                <div class="review-rating">
                                    <?php for ($i = 0; $i < 5; $i++): ?>
                                        <?= ($i < $rev['rating']) ? '★' : '☆' ?>
                                    <?php endfor; ?>
                                </div>
                                <p class="review-content"><?= nl2br(htmlspecialchars($rev['comment'])) ?></p>
                                <?php if (isset($_SESSION['user_id']) && $_SESSION['user_id'] == $rev['reviewer_id']): ?>
                                    <button class="edit-review-btn"
                                        data-review-id="<?= $rev['id'] ?>"
                                        data-rating="<?= $rev['rating'] ?>"
                                        data-comment="<?= htmlspecialchars($rev['comment'], ENT_QUOTES) ?>">
                                        Edit
                                    </button>
                                    <button class="delete-review-btn">Delete</button>
                                <?php endif; ?>
                            </div>
                        <?php endforeach; ?>
                    </div>

                </div>
            </div>
        </div>
    </div>

    <!-- === EXPERIENCE TAB === -->
    <div id="experience" class="tab-content">
        <div class="experience-container">
            <!-- PORTFOLIO SECTION -->
            <div class="portfolio-section">
                <div class="section-header">
                    <h1 class="section-main-title">Portfolio</h1>
                    <a href="portfolio-full.php?user_id=<?= $user_id ?>" class="see-all-link">See All</a>
                </div>

                <div class="cards-container">
                    <?php if (!empty($recentPortfolio)): ?>
                        <?php foreach ($recentPortfolio as $index => $event): ?>
                            <div class="card">
                                <div class="card-image">
                                    <img src="<?= htmlspecialchars($event['image_url'] ?: "/Monovent/img/portofolio" . (($index % 4) + 1) . ".jpg") ?>"
                                        alt="<?= htmlspecialchars($event['name']) ?>">
                                </div>
                                <div class="card-content">
                                    <div class="card-title"><?= htmlspecialchars($event['name']) ?></div>
                                    <div class="card-date"><?= date("F j, Y", strtotime($event['date'])) ?></div>
                                    <div class="card-text"><?= htmlspecialchars($event['description']) ?></div>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    <?php else: ?>
                        <p style="text-align:center; color:#ccc;">No joined events yet.</p>
                    <?php endif; ?>
                </div>


            </div>

            <div class="section-divider">---</div>

            <!-- Replace the entire History section in user_profile.html -->
            <div class="portfolio-section">
                <div class="section-header">
                    <h1 class="section-main-title">History</h1>
                    <a href="history-full.php" class="see-all-link">See All</a>
                </div>

                <div class="cards-container" id="historyCardsContainer">
                    <?php if (!empty($recentHistory)): ?>
                        <?php foreach ($recentHistory as $index => $event): ?>
                            <div class="card">
                                <div class="card-image">
                                    <img src="<?= htmlspecialchars($event['image_url'] ?: "/Monovent/img/portofolio" . (($index % 4) + 1) . ".jpg") ?>"
                                        alt="<?= htmlspecialchars($event['name']) ?>">
                                    <?php if (isset($_SESSION['user_id']) && $event['user_id'] == $_SESSION['user_id']): ?>
                                        <button class="edit-card-btn" onclick="window.location.href='edit-history.php?id=<?= $event['id'] ?>'">✏️ Edit</button>
                                    <?php endif; ?>
                                </div>
                                <div class="card-content">
                                    <div class="card-title"><?= htmlspecialchars($event['name']) ?></div>
                                    <div class="card-date"><?= date("F j, Y", strtotime($event['date'])) ?></div>
                                    <div class="card-text"><?= htmlspecialchars($event['description']) ?></div>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    <?php else: ?>
                        <p style="text-align:center; color:#ccc;">No events added yet.</p>
                    <?php endif; ?>
                </div>

            </div>



        </div>
    </div>
    <!-- Review Modal -->
    <div id="reviewModal" class="review-modal">
        <div class="review-modal-content">
            <div class="floating-shapes"></div>

            <div class="review-modal-header">
                <h2>Share Your Experience</h2>
                <button class="close-modal">&times;</button>
            </div>

            <div class="review-modal-scroll">
                <div class="review-question">
                    <div class="emoji-animation">✨</div>
                    <h3>How was your experience with <span class="user-highlight">Sarah Benali</span>?</h3>
                </div>

                <div class="rating-section">
                    <div class="rating-stars-input">
                        <span class="star" data-rating="1">☆</span>
                        <span class="star" data-rating="2">☆</span>
                        <span class="star" data-rating="3">☆</span>
                        <span class="star" data-rating="4">☆</span>
                        <span class="star" data-rating="5">☆</span>
                    </div>
                    <div class="rating-text">Tap the stars to rate</div>
                </div>

                <form method="POST" class="review-form" id="reviewForm" action="/Monovent/add-review.php">
                    <textarea name="comment" class="review-textarea" required></textarea>
                    <input type="hidden" name="rating" id="ratingInput">
                    <input type="hidden" name="reviewee_id" value="<?= $user_id ?>">


                    <div class="character-count">
                        <span class="current-chars">0</span>/500 characters
                    </div>
                </form>

            </div>

            <div class="review-actions">
                <button class="cancel-review">Cancel</button>
                <button type="button" class="submit-review">Post Review</button>

            </div>

        </div>
    </div>
    <script>
        function showSuccessMessage() {
            // Create success notification
            const successMsg = document.createElement('div');
            successMsg.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #a8e6cf, #88d8b0);
        color: #2d5016;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.5s ease-out;
        font-weight: 500;
    `;
            successMsg.innerHTML = '<i class="fas fa-check-circle"></i> Profile updated successfully!';

            document.body.appendChild(successMsg);

            // Remove after 3 seconds
            setTimeout(() => {
                successMsg.style.animation = 'slideOut 0.5s ease-in';
                setTimeout(() => {
                    if (successMsg.parentNode) {
                        successMsg.parentNode.removeChild(successMsg);
                    }
                }, 500);
            }, 3000);


            window.history.replaceState({}, document.title, window.location.pathname);
        }


        const style = document.createElement('style');
        style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .skill-tag {
        display: inline-block;
        background: rgba(168, 230, 207, 0.2);
        color: #a8e6cf;
        padding: 5px 12px;
        border-radius: 20px;
        margin: 5px;
        font-size: 14px;
        border: 1px solid rgba(168, 230, 207, 0.3);
    }
    
    .language-tag {
        display: inline-flex;
        align-items: center;
        background: rgba(255, 255, 255, 0.1);
        color: white;
        padding: 5px 12px;
        border-radius: 20px;
        margin: 5px;
        font-size: 14px;
        border: 1px solid rgba(255, 255, 255, 0.2);
    }
    
    .language-flag {
        margin-right: 8px;
        font-size: 16px;
    }
`;
        document.head.appendChild(style);

        // Call this function when the page loads
        document.addEventListener('DOMContentLoaded', function() {
            // Check if languages data is completely broken
            const savedData = localStorage.getItem('profileData');
            if (savedData) {
                try {
                    const profileData = JSON.parse(savedData);

                    // If languages exist but are showing as [object Object], reset them
                    if (profileData.languages &&
                        (profileData.languages[0] === '[object Object]' ||
                            !Array.isArray(profileData.languages) ||
                            (profileData.languages[0] && typeof profileData.languages[0] !== 'object' && typeof profileData.languages[0] !== 'string'))) {

                        console.log('Detected corrupted language data, resetting...');

                        // Completely reset languages to defaults
                        profileData.languages = ['Arabic', 'English', 'French'];

                        localStorage.setItem('profileData', JSON.stringify(profileData));
                        console.log('Reset corrupted language data to defaults');
                    }
                } catch (error) {
                    console.error('Error checking language data:', error);
                }
            }

            loadProfileData();

            // Check if we're coming from edit page with updates
            const urlParams = new URLSearchParams(window.location.search);
            if (urlParams.has('updated')) {
                showSuccessMessage();
            }

            // Load history data
            loadHistoryData();
        });

        // Call this when the page loads
        document.addEventListener('DOMContentLoaded', function() {
            loadHistoryData();

            // Check if we need to show a success message
            const urlParams = new URLSearchParams(window.location.search);
            if (urlParams.get('updated') === 'true' || urlParams.get('deleted') === 'true') {
                showHistorySuccessMessage(
                    urlParams.get('updated') === 'true' ?
                    'History item updated successfully!' :
                    'History item deleted successfully!'
                );
                // Reload history data to reflect changes
                loadHistoryData();
            }
        });

        function showHistorySuccessMessage(message) {
            const successDiv = document.createElement('div');
            successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(168, 230, 207, 0.9);
        color: #333;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 1000;
        animation: slideInRight 0.5s ease-out;
        font-weight: bold;
        border: 2px solid #a8e6cf;
    `;
            successDiv.textContent = message;
            document.body.appendChild(successDiv);

            setTimeout(() => {
                successDiv.remove();
            }, 3000);

            // Remove the URL parameter
            window.history.replaceState({}, document.title, window.location.pathname + '?tab=experience');
        }
    </script>

    <script>
        const profileUserId = <?= (int)$user_id ?>;
    </script>
    <script src="/Monovent/js/script2.js"></script>
    <script src="/Monovent/js/review-modal.js"></script>
    <script src="/Monovent/js/mobile-menu.js"></script>
</body>

</html>