<?php
session_start(); // start session to get logged-in user info
require_once "../phps/config/db.php"; // database connection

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
// ================== HANDLE REVIEW SUBMISSION ==================
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['rating'], $_POST['comment'])) {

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
    SELECT r.rating, r.comment, r.created_at, u.full_name AS reviewer_name
    FROM reviews r
    JOIN users u ON r.reviewer_id = u.id
    WHERE r.reviewee_id = ?
    ORDER BY r.created_at DESC
");
$stmt->execute([$user_id]);
$reviews = $stmt->fetchAll(PDO::FETCH_ASSOC);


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
                <li><a href="/Monovent/html/index.html#home">Home</a></li>
                <li><a href="/Monovent/html/index.html#ourservices">Services</a></li>
                <li><a href="/Monovent/html/index.html#exploreevent">Events</a></li>
                <li><a href="/Monovent/html/index.html#aboutus">About</a></li>
                <li><a href="/Monovent/html/index.html#contact">Contact</a></li>
                <li><a href="/Monovent/html/user_profile.html">profile</a></li>
            </ul>
        </nav>
    </header>

    <div class="profile-card">
        <!-- LEFT SIDE -->
        <div class="profile-left">
            <div class="image-profile">
                <img class="profile-pic" src="/Monovent/img/photo_profile_main.jpg" alt="Profile Picture">
            </div>
            <div class="user-name">
                <h2 data-field="fullName"><?= htmlspecialchars($user['full_name']) ?></h2>
                <p style="color: #aaaaaa; font-size: 14px;"><?= htmlspecialchars($user['qualifications']) ?></p>
                <p> <img class="university-icon" src="/Monovent/img/icons/university_icon.svg" alt="university"><?= htmlspecialchars($user['university']) ?>
                </p>
                <button onclick="location.href='edit-profile.html'">Edit</button>
            </div>

        </div>

        <!-- DIVIDER -->
        <div class="profile-divider"></div>

        <!-- RIGHT SIDE -->
        <div class="profile-right">
            <div class="profile-info">
                <div class="titles">
                    <p>Availability :</p>
                    <p>Age :</p>
                    <p>Location :</p>
                    <p>Years experience :</p>
                </div>

                <div class="details">
                    <p data-field="availability"><?= htmlspecialchars($user['availability']) ?></p>
                    <p data-field="age"><?= $age ?></p>
                    <p data-field="location"><?= htmlspecialchars($user['location']) ?></p>
                    <p data-field="experience"><?= htmlspecialchars($user['years_of_experience']) ?></p>
                </div>
            </div>

            <div class="socials">
                <a href="https://github.com/" target="_blank" class="social-link github-link" data-field="github">
                    <img class="github-icon" src="/Monovent/img/icons/github.svg" alt="github">
                </a>
                <a href="https://x.com/" target="_blank" class="social-link twitter-link" data-field="twitter">
                    <img class="twitter-icon" src="/Monovent/img/icons/twitter.svg" alt="twitter">
                </a>
                <a href="https://www.instagram.com/" target="_blank" class="social-link instagram-link"
                    data-field="instagram">
                    <img class="instagram-icon" src="/Monovent/img/icons/instagram.svg" alt="instagram">
                </a>
                <a href="https://www.linkedin.com/" target="_blank" class="social-link linkedin-link"
                    data-field="linkedin">
                    <img class="linkedin-icon" src="/Monovent/img/icons/linkedin.svg" alt="linkedin">
                </a>
                <a href="https://www.facebook.com/" target="_blank" class="social-link facebook-link"
                    data-field="facebook">
                    <img class="facebook-icon" src="/Monovent/img/icons/facebook.svg" alt="Facebook">
                </a>
                <a href="https://www.pinterest.com/" target="_blank" class="social-link pinterest-link"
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
                    <?php foreach ($reviews as $rev): ?>
                        <div class="review">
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
                        </div>
                    <?php endforeach; ?>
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
                    <a href="portfolio-full.html" class="see-all-link">See All</a>
                </div>

                <div class="cards-container">
                    <div class="card">
                        <div class="card-image">
                            <img src="/Monovent/img/portofolio1.jpg" alt="AF ETC - ENSIA">

                        </div>
                        <div class="card-content">
                            <div class="card-title">AT ABC - NHSM</div>
                            <div class="card-date">september 23,2025</div>
                            <div class="card-text">
                                building a program that help students in universities to do their mathematical homeworks
                                ……
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-image">
                            <img src="/Monovent/img/portofolio2.jpg" alt="AI GOG - ENSIA">

                        </div>
                        <div class="card-content">
                            <div class="card-title">AT EBEC - ENSIA</div>
                            <div class="card-date">october 07,2025</div>
                            <div class="card-text">
                                designing a website for managing events and searching for more informations
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-image">
                            <img src="/Monovent/img/portofolio3.jpg" alt="AI ABC - NHSM">

                        </div>
                        <div class="card-content">
                            <div class="card-title">AT GDG - ENSIA</div>
                            <div class="card-date">november 19,2025</div>
                            <div class="card-text">
                                helping in the organisation of the event and designing the posters and the flyers
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-image">
                            <img src="/Monovent/img/portofolio4.jpg" alt="AI ETC - ENSIA">

                        </div>
                        <div class="card-content">
                            <div class="card-title">AT ETC - ENSIA</div>
                            <div class="card-date">decomber 31,2025</div>
                            <div class="card-text">
                                building a c++ program that can calculate the sum , the product , the substraction of
                                two complex
                                numbers
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <div class="section-divider">---</div>

            <!-- Replace the entire History section in user_profile.html -->
            <div class="portfolio-section">
                <div class="section-header">
                    <h1 class="section-main-title">History</h1>
                    <a href="history-full.html" class="see-all-link">See All</a>
                </div>

                <div class="cards-container" id="historyCardsContainer">
                    <!-- Cards will be dynamically loaded from JavaScript -->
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

                <form method="POST" class="review-form">
                    <textarea name="comment" class="review-textarea" required></textarea>
                    <input type="hidden" name="rating" id="ratingInput">


                    <div class="character-count">
                        <span class="current-chars">0</span>/500 characters
                    </div>
            </div>

            <div class="review-actions">
                <button class="cancel-review">Cancel</button>
                <button type="submit" class="submit-review">Post Review</button>
            </div>
            </form>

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
        // Load and display history data
        function loadHistoryData() {
            const savedHistory = localStorage.getItem('historyData');
            if (savedHistory) {
                try {
                    const historyData = JSON.parse(savedHistory);
                    updateHistoryDisplay(historyData);
                    console.log('History data loaded:', historyData);
                } catch (error) {
                    console.error('Error loading history data:', error);
                }
            }
        }



        function formatHistoryDate(dateString) {
            if (!dateString) return '';
            try {
                const date = new Date(dateString);
                return date.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
            } catch (e) {
                return dateString;
            }
        }

        function editHistoryItem(historyId) {
            window.location.href = `edit-history.html?id=${historyId}&returnTo=experience`;
        }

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
        // Function to load and display history data
        function loadHistoryData() {
            const savedHistory = localStorage.getItem('historyData');
            const historyContainer = document.getElementById('historyCardsContainer');

            if (!historyContainer) return;

            if (savedHistory) {
                try {
                    const historyData = JSON.parse(savedHistory);
                    updateHistoryDisplay(historyData);
                    console.log('History data loaded:', historyData);
                } catch (error) {
                    console.error('Error loading history data:', error);
                    // Load default data if there's an error
                    loadDefaultHistory();
                }
            } else {
                // Load default data if no saved data
                loadDefaultHistory();
            }
        }

        function updateHistoryDisplay(historyData) {
            const historyContainer = document.getElementById('historyCardsContainer');
            if (!historyContainer) return;

            historyContainer.innerHTML = '';

            if (historyData.length === 0) {
                historyContainer.innerHTML = '<p style="text-align: center; color: #ccc; grid-column: 1 / -1;">No history items yet. Add your first project!</p>';
                return;
            }

            // SHOW ONLY FIRST 4 ITEMS in Experience tab
            const itemsToShow = historyData.slice(0, 4);

            // Create cards for each history item (only first 4)
            itemsToShow.forEach((item, index) => {
                const card = document.createElement('div');
                card.className = 'card';

                // Use the actual image from the data (could be base64 or URL)
                const imageSrc = item.image || `/Monovent/img/portofolio${(index % 4) + 1}.jpg`;

                card.innerHTML = `
            <div class="card-image">
                <img src="${imageSrc}" alt="${item.title}" onerror="this.src='/Monovent/img/portofolio${(index % 4) + 1}.jpg'">
                <button class="edit-card-btn" onclick="editHistoryItem('${item.id}')">✏️ Edit</button>
            </div>
            <div class="card-content">
                <div class="card-title">${item.title}</div>
                <div class="card-date">${formatHistoryDate(item.date)}</div>
                <div class="card-text">${item.description}</div>
            </div>
        `;

                historyContainer.appendChild(card);
            });
        }

        function loadDefaultHistory() {
            const historyContainer = document.getElementById('historyCardsContainer');
            if (!historyContainer) return;

            // Default history items
            const defaultHistory = [{
                    id: '0',
                    title: 'AT GDG - ENSIA',
                    date: '2025-09-23',
                    description: 'building a c++ program that can calculate the sum , the product , the substraction of two complex numbers',
                    image: '/Monovent/img/portofolio1.jpg',
                    type: 'Web Development'
                },
                {
                    id: '1',
                    title: 'AT ETC - ENSIA',
                    date: '2025-10-07',
                    description: 'helping in the organisation of the event and designing the posters and the flyers',
                    image: '/Monovent/img/portofolio2.jpg',
                    type: 'Web Development'
                },
                {
                    id: '2',
                    title: 'AT ABC - NHSM',
                    date: '2025-11-19',
                    description: 'building a website that help students in universities to do their mathematical homeworks',
                    image: '/Monovent/img/portofolio3.jpg',
                    type: 'Web Development'
                },
                {
                    id: '3',
                    title: 'AT EBEC - ENSIA',
                    date: '2025-12-31',
                    description: 'designing a website for managing events and searching for more informations',
                    image: '/Monovent/img/portofolio4.jpg',
                    type: 'Web Development'
                }
            ];

            updateHistoryDisplay(defaultHistory);
        }

        function formatHistoryDate(dateString) {
            if (!dateString) return '';
            try {
                const date = new Date(dateString);
                return date.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
            } catch (e) {
                return dateString;
            }
        }

        function editHistoryItem(historyId) {
            // Store the current history item in temporary storage for editing
            const savedHistory = localStorage.getItem('historyData');
            if (savedHistory) {
                try {
                    const historyData = JSON.parse(savedHistory);
                    const itemToEdit = historyData.find(item => item.id === historyId);
                    if (itemToEdit) {
                        localStorage.setItem('currentHistoryEdit', JSON.stringify(itemToEdit));
                    }
                } catch (error) {
                    console.error('Error preparing history item for editing:', error);
                }
            }

            window.location.href = `edit-history.html?id=${historyId}&returnTo=experience`;
        }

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
    <script src="/Monovent/js/review-modal.js"></script>
    <script src="/Monovent/js/script2.js"></script>
    <script src="/Monovent/js/mobile-menu.js"></script>
</body>

</html>