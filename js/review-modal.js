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

    const rating = document.getElementById('ratingInput').value;
    const comment = document.querySelector('.review-textarea').value.trim();

    if (!rating) {
        alert('Please select a rating ⭐');
        return;
    }

    if (!comment) {
        alert('Please write a comment ✍️');
        return;
    }

    submitReviewBtn.disabled = true;
    submitReviewBtn.textContent = '🌟 Publishing...';

    document.getElementById('reviewForm').submit();
});



    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && reviewModal.classList.contains('active')) {
            closeModal();
        }
    });
});


