function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const mobileMenuClose = document.getElementById('mobileMenuClose');

    if (mobileMenuBtn && mobileMenuOverlay) {
        mobileMenuBtn.addEventListener('click', function () {
            mobileMenuOverlay.classList.add('active');
        });

        mobileMenuClose.addEventListener('click', function () {
            mobileMenuOverlay.classList.remove('active');
        });

        // Close menu when clicking on links
        const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function () {
                mobileMenuOverlay.classList.remove('active');
            });
        });
    }
}

// IMPROVED PROFILE DATA LOADING FUNCTION
// Load profile picture from localStorage
// Load profile picture from localStorage
function loadProfilePicture() {
    console.log('=== LOADING PROFILE PICTURE ===');
    const savedPicture = localStorage.getItem('profilePicture');
    console.log('Saved picture in localStorage:', savedPicture ? 'EXISTS' : 'NOT FOUND');

    if (savedPicture) {
        // Try ALL possible selectors for the profile image
        const profileImg = document.querySelector('.profile-pic, .profile-photo img, img.profile-pic, .image-profile img');
        console.log('Profile image element found:', profileImg);

        if (profileImg) {
            profileImg.src = savedPicture;
            console.log('Profile picture loaded successfully from localStorage');
        } else {
            console.log('ERROR: Profile image element not found. Searching all images:');
            document.querySelectorAll('img').forEach((img, index) => {
                console.log(`Image ${index}:`, {
                    classes: img.className,
                    src: img.src,
                    alt: img.alt
                });
            });
        }
    } else {
        console.log('No profile picture found in localStorage');
    }
}

// IMPROVED PROFILE DATA LOADING FUNCTION
function loadProfileDataToPage() {
    console.log('=== LOADING PROFILE DATA ===');
    const profileData = JSON.parse(localStorage.getItem('profileData'));
    const profilePicture = localStorage.getItem('profilePicture');

    console.log('Profile data from localStorage:', profileData);
    console.log('Profile picture from localStorage:', profilePicture ? 'EXISTS' : 'NOT FOUND');

    if (profileData) {
        console.log('Loading profile data:', profileData);

        // Update ALL profile information fields
        updateProfileField('fullName', profileData.fullName, 'User name');
        updateProfileField('phone', profileData.phone, '0505 05 05 05');
        updateProfileField('email', profileData.email, 'hello555@gmail.com');
        updateProfileField('dob', formatDate(profileData.dob), '15/09/2006');
        updateProfileField('gender', getGenderText(profileData.gender), 'Female');
        updateProfileField('availability', profileData.availability, 'Full-time (40hr/h)');
        updateProfileField('age', profileData.age, '22');
        updateProfileField('location', profileData.location, 'Sidi Abdellah, Zeralda');
        updateProfileField('experience', profileData.experience, '3');
        updateProfileField('about', profileData.about, getDefaultAboutText());
        updateUniversityAndQualifications(profileData);
        // Update skills
        updateSkills(profileData.skills);

        // Update languages
        updateLanguages(profileData.languages);

        // Update social media links
        updateSocialLinks(profileData);

        console.log('Profile data loaded successfully');
    } else {
        console.log('No saved profile data found');
    }
}

// Helper function to update profile fields
function updateUniversityAndQualifications(profileData) {
    // Update qualifications (the title under the name)
    const qualificationsElement = document.querySelector('.user-name p:nth-child(2)');
    if (qualificationsElement && profileData.qualifications) {
        qualificationsElement.textContent = profileData.qualifications;
    }

    // Update university (the line with university icon)
    const universityElement = document.querySelector('.user-name p:nth-child(3)');
    if (universityElement && profileData.university) {
        // Keep the icon but update the text
        universityElement.innerHTML = `<img class="university-icon" src="/Monovent/img/icons/university_icon.svg" alt="university">${profileData.university}`;
    }
}
function updateProfileField(fieldName, value, defaultValue) {
    const elements = document.querySelectorAll(`[data-field="${fieldName}"]`);
    elements.forEach(element => {
        if (element && value) {
            element.textContent = value;
        } else if (element && defaultValue) {
            element.textContent = defaultValue;
        }
    });
}

// Helper function for gender text
function getGenderText(gender) {
    if (gender === 'male') return 'Male';
    if (gender === 'female') return 'Female';
    return gender || 'Female';
}

// Helper function for default about text
function getDefaultAboutText() {
    return "Sarah Benali, a passionate Web Developer with over 3 years of experience building responsive and user-friendly websites. I specialize in HTML, CSS, JavaScript, and React, and I love turning ideas into elegant digital experiences. I've worked on projects ranging from personal portfolios to full-stack web applications. My goal is to create clean, accessible, and visually appealing interfaces that make the web a better place for everyone.";
}

function updateSkills(skills) {
    const skillsContainer = document.querySelector('.skills');
    if (skillsContainer) {
        skillsContainer.innerHTML = '';
        const skillsToDisplay = skills && skills.length > 0 ? skills : ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'SQL', 'Node.js', 'UX/UI'];

        skillsToDisplay.forEach(skill => {
            if (skill && skill.trim() !== '') {
                const skillSpan = document.createElement('span');
                skillSpan.textContent = skill;
                skillsContainer.appendChild(skillSpan);
            }
        });
    }
}

// Improved languages update function
function updateLanguages(languages) {
    const languagesElement = document.querySelector('[data-field="languages"]');
    if (languagesElement) {
        if (languages && languages.length > 0) {
            // Handle both string array and object array formats
            const languagesText = Array.isArray(languages[0]) ?
                languages.map(lang => lang.name || lang).join(' • ') :
                languages.join(' • ');
            languagesElement.textContent = languagesText;
        } else {
            languagesElement.textContent = 'Arabic • English • French';
        }
    }
}

function updateSocialLinks(profileData) {
    const socialLinks = {
        github: profileData.github,
        twitter: profileData.twitter,
        instagram: profileData.instagram,
        linkedin: profileData.linkedin,
        facebook: profileData.facebook,
        pinterest: profileData.pinterest
    };

    for (const [platform, url] of Object.entries(socialLinks)) {
        const linkElement = document.querySelector(`.${platform}-link`);
        if (linkElement && url) {
            linkElement.href = url;
            linkElement.target = '_blank'; // Open in new tab
        } else if (linkElement) {
            linkElement.href = '#'; // Default link if no URL
            linkElement.onclick = (e) => {
                e.preventDefault();
                alert(`Add your ${platform} URL in the edit profile page!`);
            };
        }
    }
}

function formatDate(dateString) {
    if (!dateString) return '';
    try {
        // Add timezone offset to prevent date shifting
        const date = new Date(dateString + 'T00:00:00'); // Set to local time midnight
        return date.toLocaleDateString('en-GB'); // DD/MM/YYYY format
    } catch (e) {
        console.error('Error formatting date:', e);
        return dateString;
    }
}

// Show success message if coming from edit page
function showUpdateSuccess() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('updated') === 'true') {
        window.history.replaceState({}, document.title, window.location.pathname);

        // Reload profile picture when coming from edit page
        loadProfilePicture();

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
        successDiv.textContent = 'Profile updated successfully!';
        document.body.appendChild(successDiv);

        setTimeout(() => {
            successDiv.remove();
        }, 3000);
    }
}
function showTab(tabId) {
    console.log('Switching to tab:', tabId);

    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Deactivate all tabs
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Show the clicked tab content
    const tabContent = document.getElementById(tabId);
    if (tabContent) {
        tabContent.classList.add('active');
    } else {
        console.error('Tab content not found:', tabId);
    }

    // Find and activate the clicked tab button
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        const tabText = tab.textContent.trim().toLowerCase();
        if (tabText === tabId.toLowerCase()) {
            tab.classList.add('active');
        }
    });

    // Re-animate rating bars when switching to profile tab
    if (tabId === 'profile') {
        setTimeout(animateRatingBars, 300);
    }
}

// Animate rating bars
function animateRatingBars() {
    const barFills = document.querySelectorAll('.bar-fill');

    barFills.forEach(bar => {
        const width = bar.getAttribute('data-width') + '%';
        bar.style.width = '0%';

        setTimeout(() => {
            bar.style.width = width;
        }, 200);
    });
}

// Edit Portfolio Functions
function openEditPortfolio() {
    const modal = document.getElementById('editPortfolioModal');
    modal.style.display = 'block';
    loadPortfolioData();
}

function closeEditPortfolio() {
    const modal = document.getElementById('editPortfolioModal');
    modal.style.display = 'none';
}

function loadPortfolioData() {
    // Load existing portfolio items
    const portfolioItems = document.querySelectorAll('.portfolio-section:first-child .portfolio-entry');
    const portfolioContainer = document.getElementById('portfolioItemsContainer');
    portfolioContainer.innerHTML = '';

    portfolioItems.forEach((item, index) => {
        const title = item.querySelector('.portfolio-entry-title').textContent;
        const date = item.querySelector('.portfolio-entry-date').textContent;
        const text = item.querySelector('.portfolio-text-content p').textContent;

        addPortfolioItemToEdit(title, date, text, index);
    });

    // Load existing history items
    const historyItems = document.querySelectorAll('.portfolio-section:last-child .portfolio-entry');
    const historyContainer = document.getElementById('historyItemsContainer');
    historyContainer.innerHTML = '';

    historyItems.forEach((item, index) => {
        const title = item.querySelector('.portfolio-entry-title').textContent;
        const date = item.querySelector('.portfolio-entry-date').textContent;
        const text = item.querySelector('.portfolio-text-content p').textContent;

        addHistoryItemToEdit(title, date, text, index);
    });
}

function addPortfolioItem() {
    addPortfolioItemToEdit('New Portfolio Item', 'January 01, 2025', 'Description of your portfolio item...');
}

function addHistoryItem() {
    addHistoryItemToEdit('New History Item', 'January 01, 2025', 'Description of your history item...');
}

function addPortfolioItemToEdit(title = '', date = '', text = '', index = null) {
    const container = document.getElementById('portfolioItemsContainer');
    const itemId = index !== null ? index : Date.now();

    const itemHTML = `
        <div class="portfolio-edit-item" data-id="${itemId}">
            <div class="edit-item-row">
                <input type="text" class="edit-title" placeholder="Title" value="${title}">
                <input type="text" class="edit-date" placeholder="Date" value="${date}">
            </div>
            <div class="edit-item-row">
                <textarea class="edit-text" placeholder="Description">${text}</textarea>
            </div>
            <div class="edit-item-row">
                <button class="remove-item-btn" onclick="removePortfolioItem(${itemId})">Remove</button>
            </div>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', itemHTML);
}

function addHistoryItemToEdit(title = '', date = '', text = '', index = null) {
    const container = document.getElementById('historyItemsContainer');
    const itemId = index !== null ? index : Date.now();

    const itemHTML = `
        <div class="history-edit-item" data-id="${itemId}">
            <div class="edit-item-row">
                <input type="text" class="edit-title" placeholder="Title" value="${title}">
                <input type="text" class="edit-date" placeholder="Date" value="${date}">
            </div>
            <div class="edit-item-row">
                <textarea class="edit-text" placeholder="Description">${text}</textarea>
            </div>
            <div class="edit-item-row">
                <button class="remove-item-btn" onclick="removeHistoryItem(${itemId})">Remove</button>
            </div>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', itemHTML);
}

function removePortfolioItem(id) {
    const item = document.querySelector(`.portfolio-edit-item[data-id="${id}"]`);
    if (item) {
        item.remove();
    }
}

function removeHistoryItem(id) {
    const item = document.querySelector(`.history-edit-item[data-id="${id}"]`);
    if (item) {
        item.remove();
    }
}

function savePortfolio() {
    // Save portfolio items
    const portfolioContainer = document.querySelector('.portfolio-section:first-child');
    portfolioContainer.innerHTML = '<h2 class="portfolio-section-title">My Portfolio</h2>';

    const portfolioEditItems = document.querySelectorAll('.portfolio-edit-item');
    portfolioEditItems.forEach((item, index) => {
        const title = item.querySelector('.edit-title').value;
        const date = item.querySelector('.edit-date').value;
        const text = item.querySelector('.edit-text').value;

        const portfolioHTML = `
            <div class="portfolio-entry">
                <div class="portfolio-entry-header">
                    <div class="portfolio-entry-title">${title}</div>
                    <div class="portfolio-entry-date">${date}</div>
                </div>
                <div class="portfolio-entry-content">
                    <div class="portfolio-text-with-image">
                        <img class="portfolio-image" src="../images/portofolio${(index % 4) + 1}.jpg" alt="Portfolio ${index + 1}">
                        <div class="portfolio-text-content">
                            <p>${text}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        portfolioContainer.insertAdjacentHTML('beforeend', portfolioHTML);
    });

    // Save history items
    const historyContainer = document.querySelector('.portfolio-section:last-child');
    historyContainer.innerHTML = '<h2 class="portfolio-section-title">History</h2>';

    const historyEditItems = document.querySelectorAll('.history-edit-item');
    historyEditItems.forEach((item, index) => {
        const title = item.querySelector('.edit-title').value;
        const date = item.querySelector('.edit-date').value;
        const text = item.querySelector('.edit-text').value;

        const historyHTML = `
            <div class="portfolio-entry">
                <div class="portfolio-entry-header">
                    <div class="portfolio-entry-title">${title}</div>
                    <div class="portfolio-entry-date">${date}</div>
                </div>
                <div class="portfolio-entry-content">
                    <div class="portfolio-text-with-image">
                        <img class="portfolio-image" src="../images/portofolio${(index % 4) + 1}.jpg" alt="History ${index + 1}">
                        <div class="portfolio-text-content">
                            <p>${text}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        historyContainer.insertAdjacentHTML('beforeend', historyHTML);
    });

    closeEditPortfolio();
    alert('Portfolio updated successfully!');
}

// History Edit Function
function editHistory(historyId) {
    // Get current active tab
    const currentTab = document.querySelector('.tab.active').getAttribute('data-tab');

    // Redirect to edit history page with the history ID and return tab info
    window.location.href = `edit-history.html?id=${historyId}&returnTo=${currentTab}`;
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function () {
    loadProfilePicture();
    loadProfileDataToPage();
    showUpdateSuccess();
    initMobileMenu();

    animateRatingBars();

    // Add click event listeners to tabs
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const tabText = this.textContent.trim().toLowerCase();
            showTab(tabText);
        });
    });

    // Close modal when clicking outside
    const editModal = document.getElementById('editPortfolioModal');
    if (editModal) {
        editModal.addEventListener('click', function (e) {
            if (e.target === editModal) {
                closeEditPortfolio();
            }
        });
    }

    // Close modal with close button
    const closeBtn = document.querySelector('.close-edit-modal');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeEditPortfolio);
    }
});


