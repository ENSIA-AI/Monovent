// ================== MOBILE MENU ==================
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

// ================== TABS ==================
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

// ================== RATING BARS ==================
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

// ================== SUCCESS POPUP ==================
function showUpdateSuccess() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('updated') === 'true') {
        window.history.replaceState({}, document.title, window.location.pathname);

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

// ================== INITIALIZATION ==================
document.addEventListener('DOMContentLoaded', function () {
    // Initialize mobile menu
    initMobileMenu();

    // Show success popup if needed
    showUpdateSuccess();

    // Animate rating bars on load
    animateRatingBars();

    // Add click event listeners to tabs
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const tabText = this.textContent.trim().toLowerCase();
            showTab(tabText);
        });
    });
});

