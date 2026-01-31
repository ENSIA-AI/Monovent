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
    const ratingInput = document.getElementById('ratingInput'); // ✅ FIX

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

    // ⭐ STAR RATING (FIXED)
    stars.forEach(star => {
        star.addEventListener('click', () => {
            currentRating = parseInt(star.dataset.rating);
            ratingInput.value = currentRating; // ✅ FIX: value sent to backend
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

    if (!rating || !comment) return;

    const isEdit = editingReviewId !== null;

    const url = isEdit
        ? '/Monovent/edit-review.php'
        : '/Monovent/add-review.php';

    const body = isEdit
        ? `id=${editingReviewId}&rating=${rating}&comment=${encodeURIComponent(comment)}`
        : `reviewee_id=${profileUserId}&rating=${rating}&comment=${encodeURIComponent(comment)}`;

    submitReviewBtn.disabled = true;
    submitReviewBtn.textContent = 'Saving...';

    fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body
    })
    .then(res => res.json())
    .then(data => {

        if (!data.success) {
            alert(data.message || 'Error');
            submitReviewBtn.disabled = false;
            return;
        }

        // Update review card
        const reviewDiv = document.querySelector(
            `.review[data-review-id="${editingReviewId}"]`
        );

        if (reviewDiv) {
            reviewDiv.querySelector('.review-content').textContent = comment;
            reviewDiv.querySelector('.review-rating').innerHTML =
                '★'.repeat(rating) + '☆'.repeat(5 - rating);
        }

        // Update average
        document.querySelector('.average-rating h2').textContent =
            data.average.toFixed(1);

        document.querySelector('.rating-stars strong').textContent =
            '★'.repeat(Math.round(data.average)) +
            '☆'.repeat(5 - Math.round(data.average));

        editingReviewId = null;
        submitReviewBtn.textContent = 'Post Review';
        submitReviewBtn.disabled = false;
        closeModal();
    })
    .catch(err => {
        console.error(err);
        alert('Network error');
        submitReviewBtn.disabled = false;
    });
});

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && reviewModal.classList.contains('active')) {
            closeModal();
        }
    });
});


