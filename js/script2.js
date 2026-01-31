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

document.addEventListener('DOMContentLoaded', function () {

    // DELETE review
    document.querySelectorAll('.delete-review-btn').forEach(button => {
        button.addEventListener('click', function () {
            const reviewDiv = this.closest('.review');
            const reviewId = reviewDiv.getAttribute('data-review-id');

            const confirmed = confirm("Are you sure you want to delete this review? This action cannot be undone.");
            if (!confirmed) return;

            fetch('/Monovent/delete-review.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: `id=${reviewId}`
            })
            .then(res => res.text())
            .then(response => {
                if (response === 'success') {
                    reviewDiv.remove(); // Remove review from page
                    alert('Review deleted successfully!');
                } else {
                    alert('Failed to delete review. Try again.');
                }
            });
        });
    });

    // EDIT review (inline editing)


   /* document.querySelectorAll('.edit-review-btn').forEach(button => {
        button.addEventListener('click', function () {
            const reviewDiv = this.closest('.review');
            const reviewId = reviewDiv.getAttribute('data-review-id');
            const reviewTextP = reviewDiv.querySelector('.review-content');

            // Replace <p> with <textarea> for editing
            const oldText = reviewTextP.textContent;
            const textarea = document.createElement('textarea');
            textarea.className = 'review-textarea';
            textarea.value = oldText;
            reviewDiv.insertBefore(textarea, reviewTextP);
            reviewTextP.style.display = 'none';

            // Change button to "Save"
            this.textContent = 'Save';
            this.style.backgroundColor = '#88d8b0';
            this.style.color = '#2d5016';

            // Save edited review
            this.addEventListener('click', function saveHandler() {
                const newText = textarea.value.trim();
                if (newText === '') {
                    alert('Review cannot be empty!');
                    return;
                }

                fetch('/Monovent/edit-review.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: `id=${reviewId}&text=${encodeURIComponent(newText)}`
                })
                .then(res => res.text())
                .then(response => {
                    if (response === 'success') {
                        reviewTextP.textContent = newText;
                        reviewTextP.style.display = 'block';
                        textarea.remove();

                        // Reset button
                        button.textContent = 'Edit';
                        button.style.backgroundColor = '#a8e6cf';
                        button.style.color = '#2d5016';
                        button.removeEventListener('click', saveHandler);
                        alert('Review updated successfully!');
                    } else {
                        alert('Failed to update review. Try again.');
                    }
                });
            }, { once: true }); // ensure handler runs only once
        });
    }); */

});

document.addEventListener('DOMContentLoaded', function () {

   /* const submitBtn = document.getElementById('submitReviewBtn');
    if (!submitBtn) return;

    submitBtn.addEventListener('click', function () {

        const rating = document.getElementById('ratingInput').value;
        const comment = document.querySelector('.review-textarea').value.trim();

        if (!rating || !comment) {
            alert('Please add rating and comment');
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Posting...';

        fetch('/Monovent/add-review.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body:
                `reviewee_id=${profileUserId}` +
                `&rating=${rating}` +
                `&comment=${encodeURIComponent(comment)}`
        })
        .then(res => res.text())
        .then(response => {
            if (response === 'success') {
                alert('Review added successfully!');
                location.reload();
            } else if (response === 'already_reviewed') {
                alert('You already reviewed this user.');
            } else if (response === 'not_logged_in') {
                alert('Please login first.');
            } else {
                alert('Error adding review.');
            }
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Post Review';
        });
    });*/
});
document.querySelectorAll('.edit-review-btn').forEach(btn => {
    btn.addEventListener('click', () => {

        editingReviewId = btn.dataset.reviewId;

        // Fill comment
        const textarea = document.querySelector('.review-textarea');
        textarea.value = btn.dataset.comment;

        // Fill rating
        const rating = Number(btn.dataset.rating);
        document.getElementById('ratingInput').value = rating;

        // Update stars
        document.querySelectorAll('.star').forEach(star => {
            star.classList.toggle('active', Number(star.dataset.rating) <= rating);
            star.style.color =
                Number(star.dataset.rating) <= rating ? '#FFD700' : 'rgba(255,255,255,0.2)';
        });

        // Change modal title
        document.querySelector('.review-modal-header h2').textContent = 'Edit Your Review';

        // Open modal
        document.body.classList.add('modal-open');
        const modal = document.getElementById('reviewModal');
        modal.style.display = 'flex';
        setTimeout(() => modal.classList.add('active'), 10);
    });
});
