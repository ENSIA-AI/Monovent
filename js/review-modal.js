let editingReviewId = null;

document.addEventListener('DOMContentLoaded', function () {
    const reviewModal = document.getElementById('reviewModal');
    const writeReviewBtn = document.querySelector('.review-btn');
    const closeModalBtn = document.querySelector('.close-modal');
    const cancelReviewBtn = document.querySelector('.cancel-review');
    const stars = document.querySelectorAll('.star');
    const reviewTextarea = document.querySelector('.review-textarea');
    const submitReviewBtn = document.querySelector('.submit-review');
    const characterCount = document.querySelector('.current-chars');
    const ratingInput = document.getElementById('ratingInput');
    attachListenersToAllExistingReviews();

    let currentRating = 0;

    writeReviewBtn.addEventListener('click', function (e) {
        e.preventDefault();
        document.body.classList.add('modal-open');
        reviewModal.style.display = 'flex';
        setTimeout(() => reviewModal.classList.add('active'), 10);
    });

    function closeModal() {
        document.body.classList.remove('modal-open');
        reviewModal.classList.remove('active');
        setTimeout(() => reviewModal.style.display = 'none', 500);
    }

    closeModalBtn.addEventListener('click', closeModal);
    cancelReviewBtn.addEventListener('click', closeModal);

    reviewModal.addEventListener('click', function (e) {
        if (e.target === reviewModal) closeModal();
    });

    // ⭐ STAR RATING
    stars.forEach(star => {
        star.addEventListener('click', () => {
            currentRating = parseInt(star.dataset.rating);
            ratingInput.value = currentRating;
            updateStars();
            if (currentRating === 5) celebrate();
        });

        star.addEventListener('mouseover', () => {
            highlightStars(parseInt(star.dataset.rating));
        });
    });

    document.querySelector('.rating-stars-input')
        .addEventListener('mouseleave', updateStars);

    function updateStars() {
        stars.forEach(s => {
            const rating = parseInt(s.dataset.rating);
            s.classList.toggle('active', rating <= currentRating);
            s.style.color = rating <= currentRating ? '#FFD700' : 'rgba(255,255,255,0.2)';
        });
        checkForm();
    }

    function highlightStars(rating) {
        stars.forEach(s => {
            const starRating = parseInt(s.dataset.rating);
            s.style.color = starRating <= rating ? '#FFD700' : 'rgba(255,255,255,0.2)';
        });
    }

    function celebrate() {
        const emoji = document.querySelector('.emoji-animation');
        emoji.textContent = '🌟';
        setTimeout(() => emoji.textContent = '✨', 1500);
    }

    reviewTextarea.addEventListener('input', function () {
        const length = this.value.length;
        characterCount.textContent = length;
        characterCount.classList.toggle('warning', length > 450);

        if (length > 500) {
            this.value = this.value.substring(0, 500);
        }
        checkForm();
    });

    function checkForm() {
        const hasText = reviewTextarea.value.trim().length > 0;
        const hasRating = currentRating > 0;
        submitReviewBtn.disabled = !(hasText && hasRating);
    }

    submitReviewBtn.addEventListener('click', function () {
        const rating = parseInt(ratingInput.value);
        const comment = reviewTextarea.value.trim();

        if (!rating || !comment) {
            alert('Please select a rating and write a comment');
            return;
        }

        const isEdit = editingReviewId !== null;
        const url = isEdit ? '/Monovent/edit-review.php' : '/Monovent/add-review.php';

        submitReviewBtn.disabled = true;
        const originalText = submitReviewBtn.textContent;
        submitReviewBtn.textContent = 'Saving...';

        const formData = new URLSearchParams();
        if (isEdit) {
            formData.append('id', editingReviewId);
        } else {
            formData.append('reviewee_id', profileUserId);
        }
        formData.append('rating', rating);
        formData.append('comment', comment);

        fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: formData
        })
            .then(response => {
                return response.json();
            })
            .then(data => {
                console.log('Response:', data);

                if (!data.success) {
                    alert(data.message || 'Error occurred');
                    resetSubmitButton();
                    return;
                }

                // SUCCESS - Update UI without refresh
                if (isEdit) {
                    // Update existing review
                    updateExistingReview(editingReviewId, rating, comment);

                    // Update average if provided
                    if (data.average) {
                        updateAverageRating(data.average);
                    }
                } else {
                    // Add new review
                    addNewReviewToUI({
                        id: data.review_id || Date.now(),
                        reviewer_name: data.reviewer_name || 'You',
                        rating: rating,
                        comment: comment,
                        created_at: new Date().toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                        }),
                        reviewer_id: profileUserId  // Use the profileUserId variable
                    });

                    // Update review count
                    updateReviewCount();
                }

                // Update rating bars
                updateRatingBars();

                // Update average rating if provided
                if (data.average) {
                    updateAverageRating(data.average);
                }

                // Reset and close
                resetReviewForm();
                closeModal();

                // Show success message
                showSuccessNotification(isEdit ? 'Review updated!' : 'Review posted!');
            })
            .catch(error => {
                console.error('Fetch error:', error);
                alert('Network error. Please try again.');
                resetSubmitButton();
            });

        function resetSubmitButton() {
            submitReviewBtn.disabled = false;
            submitReviewBtn.textContent = originalText;
        }
    });

    // Helper function to update existing review
    function updateExistingReview(reviewId, rating, comment) {
        const reviewDiv = document.querySelector(`.review[data-review-id="${reviewId}"]`);
        if (reviewDiv) {
            reviewDiv.querySelector('.review-content').textContent = comment;
            reviewDiv.querySelector('.review-rating').innerHTML =
                '★'.repeat(rating) + '☆'.repeat(5 - rating);
        }
    }

    // Helper function to add new review to UI
    function addNewReviewToUI(reviewData) {
        const newReview = document.createElement('div');
        newReview.className = 'review';
        newReview.dataset.reviewId = reviewData.id;

        // Header
        const header = document.createElement('div');
        header.className = 'review-header';

        const info = document.createElement('div');
        info.className = 'reviewer-info';

        const name = document.createElement('p');
        name.className = 'reviewer-name';
        name.textContent = reviewData.reviewer_name;

        info.appendChild(name);

        const date = document.createElement('span');
        date.className = 'review-date';
        date.textContent = reviewData.created_at;

        header.append(info, date);

        // Rating
        const ratingDiv = document.createElement('div');
        ratingDiv.className = 'review-rating';
        ratingDiv.textContent =
            '★'.repeat(reviewData.rating) + '☆'.repeat(5 - reviewData.rating);

        // Comment ✅ FIXED
        const content = document.createElement('p');
        content.className = 'review-content';
        content.textContent = reviewData.comment;

        // Buttons
        const editBtn = document.createElement('button');
        editBtn.className = 'edit-review-btn';
        editBtn.dataset.reviewId = reviewData.id;
        editBtn.dataset.rating = reviewData.rating;
        editBtn.dataset.comment = reviewData.comment.replace(/"/g, '&quot;'); editBtn.textContent = 'Edit';

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-review-btn';
        deleteBtn.textContent = 'Delete';

        newReview.append(header, ratingDiv, content, editBtn, deleteBtn);

        const container = document.querySelector('.reviews-list');

        if (!container) {
            console.error('Reviews list container not found');
            return;
        }

        container.prepend(newReview);
        attachEventListenersToNewReview(newReview);
    }


    // Helper function to update average rating
    function updateAverageRating(average) {
        const avgElement = document.querySelector('.average-rating h2');
        if (avgElement) {
            avgElement.textContent = average.toFixed(1);
        }

        const starsElement = document.querySelector('.rating-stars strong');
        if (starsElement) {
            const roundedAvg = Math.round(average);
            starsElement.innerHTML = '★'.repeat(roundedAvg) + '☆'.repeat(5 - roundedAvg);
        }
    }

    // Helper function to update review count
    function updateReviewCount() {
        const reviews = document.querySelectorAll('.review');
        const count = reviews.length;
        const countElement = document.querySelector('.rating-stars p:last-child');

        if (countElement) {
            countElement.textContent = `Based on ${count} review${count !== 1 ? 's' : ''}`;
        }
    }

    // Helper function to update rating bars
    function updateRatingBars() {
        const reviews = document.querySelectorAll('.review');
        const stars_count = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

        reviews.forEach(review => {
            const stars = (review.querySelector('.review-rating').textContent.match(/★/g) || []).length;
            if (stars >= 1 && stars <= 5) {
                stars_count[stars] = (stars_count[stars] || 0) + 1;
            }
        });

        const total = reviews.length || 1;

        // Update each bar (5 to 1)
        document.querySelectorAll('.bar').forEach((bar, index) => {
            const starValue = 5 - index;
            const count = stars_count[starValue] || 0;
            const percent = Math.round((count / total) * 100);

            const barFill = bar.querySelector('.bar-fill');
            const percentSpan = bar.querySelector('span:last-child');

            if (barFill) {
                barFill.style.width = percent + '%';
            }

            if (percentSpan) {
                percentSpan.textContent = percent + '%';
            }
        });
    }

    // Helper function to attach event listeners to new review
    function attachEventListenersToNewReview(reviewElement) {
        // Edit button
        const editBtn = reviewElement.querySelector('.edit-review-btn');
        if (editBtn) {
            editBtn.addEventListener('click', function () {
                editingReviewId = this.dataset.reviewId;
                reviewTextarea.value = this.dataset.comment;
                ratingInput.value = this.dataset.rating;
                currentRating = parseInt(this.dataset.rating);

                updateStars();

                document.querySelector('.review-modal-header h2').textContent = 'Edit Your Review';

                document.body.classList.add('modal-open');
                const modal = document.getElementById('reviewModal');
                modal.style.display = 'flex';
                setTimeout(() => modal.classList.add('active'), 10);
            });
        }

        // Delete button
        const deleteBtn = reviewElement.querySelector('.delete-review-btn');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', function () {
                const reviewDiv = this.closest('.review');
                const reviewId = reviewDiv.getAttribute('data-review-id');

                if (!confirm("Are you sure you want to delete this review?")) return;

                fetch('/Monovent/delete-review.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: `id=${reviewId}`
                })
                    .then(res => res.text())
                    .then(response => {
                        if (response === 'success') {
                            reviewDiv.remove();

                            if (editingReviewId == reviewId) {
                                editingReviewId = null;
                            }
                            // Update stats after deletion
                            updateReviewCount();
                            updateRatingBars();
                            updateAverageAfterDeletion();

                            showSuccessNotification('Review deleted!');
                        } else {
                            alert('Failed to delete review.');
                        }
                    });
            });
        }
    }

    // Helper function to update average after deletion
    function updateAverageAfterDeletion() {
        const reviews = document.querySelectorAll('.review');

        if (reviews.length === 0) {
            // No reviews left
            document.querySelector('.average-rating h2').textContent = '0.0';
            document.querySelector('.rating-stars strong').textContent = '☆☆☆☆☆';
            return;
        }

        // Calculate new average
        let totalRating = 0;
        reviews.forEach(review => {
            const stars = (review.querySelector('.review-rating').textContent.match(/★/g) || []).length;
            totalRating += stars;
        });

        const newAverage = totalRating / reviews.length;
        const roundedAvg = Math.round(newAverage);

        document.querySelector('.average-rating h2').textContent = newAverage.toFixed(1);
        document.querySelector('.rating-stars strong').textContent =
            '★'.repeat(roundedAvg) + '☆'.repeat(5 - roundedAvg);
    }

    // Helper function to reset review form
    function resetReviewForm() {
        reviewTextarea.value = '';
        characterCount.textContent = '0';
        currentRating = 0;
        ratingInput.value = '';
        updateStars();
        editingReviewId = null;
        document.querySelector('.review-modal-header h2').textContent = 'Share Your Experience';
        submitReviewBtn.disabled = true;
        submitReviewBtn.textContent = 'Post Review';
    }

    // Helper function to show success notification
    function showSuccessNotification(message) {
        // Remove any existing notifications
        document.querySelectorAll('.success-notification').forEach(notification => {
            notification.remove();
        });

        const notification = document.createElement('div');
        notification.className = 'success-notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #a8e6cf, #88d8b0);
            color: #2d5016;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.5s ease-out;
            font-weight: 500;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Add CSS for animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        .success-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #a8e6cf, #88d8b0);
            color: #2d5016;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.5s ease-out;
            font-weight: 500;
        }
    `;
    document.head.appendChild(style);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && reviewModal.classList.contains('active')) {
            closeModal();
        }
    });
    // Function to attach listeners to ALL existing reviews on page load
    function attachListenersToAllExistingReviews() {
        console.log("📋 Attaching listeners to all existing reviews");

        const reviews = document.querySelectorAll('.review');
        console.log(`Found ${reviews.length} reviews to attach listeners to`);

        reviews.forEach(review => {
            attachEventListenersToNewReview(review);
        });
    }
});