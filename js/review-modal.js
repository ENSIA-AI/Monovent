document.addEventListener('DOMContentLoaded', function() {
    const reviewModal = document.getElementById('reviewModal');
    const writeReviewBtn = document.querySelector('.review-btn');
    const closeModalBtn = document.querySelector('.close-modal');
    const cancelReviewBtn = document.querySelector('.cancel-review');
    const stars = document.querySelectorAll('.star');
    const reviewTextarea = document.querySelector('.review-textarea');
    const submitReviewBtn = document.querySelector('.submit-review');
    const characterCount = document.querySelector('.current-chars');
    
    let currentRating = 0;
    writeReviewBtn.addEventListener('click', function(e) {
        e.preventDefault();
        document.body.classList.add('modal-open');
        reviewModal.style.display = 'flex';
        setTimeout(() => reviewModal.classList.add('active'), 10);
    });

    // Close modal with body scroll unlock
    function closeModal() {
        document.body.classList.remove('modal-open');
        reviewModal.classList.remove('active');
        setTimeout(() => reviewModal.style.display = 'none', 500);
    }

    closeModalBtn.addEventListener('click', closeModal);
    cancelReviewBtn.addEventListener('click', closeModal);

    // Close modal when clicking outside
    reviewModal.addEventListener('click', function(e) {
        if (e.target === reviewModal) closeModal();
    });

    // Star rating
    stars.forEach(star => {
        star.addEventListener('click', () => {
            currentRating = parseInt(star.dataset.rating);
            updateStars();
            if (currentRating === 5) celebrate();
        });

        star.addEventListener('mouseover', () => {
            highlightStars(parseInt(star.dataset.rating));
        });
    });

    document.querySelector('.rating-stars-input').addEventListener('mouseleave', updateStars);

    function updateStars() {
        stars.forEach(s => {
            const rating = parseInt(s.dataset.rating);
            s.classList.toggle('active', rating <= currentRating);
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

    // Text area functionality
    reviewTextarea.addEventListener('input', function() {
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

    // Submit review
    submitReviewBtn.addEventListener('click', function() {
        if (submitReviewBtn.disabled) return;
        
        submitReviewBtn.disabled = true;
        submitReviewBtn.textContent = '🌟 Publishing...';
        
        setTimeout(() => {
            document.querySelector('.review-modal-scroll').innerHTML = `
                <div class="review-success">
                    <div class="success-animation">🎉</div>
                    <h3>Amazing! Review Posted</h3>
                    <p>Your feedback helps others discover great talent</p>
                </div>
            `;
            
            document.querySelector('.review-actions').innerHTML = `
                <button class="cancel-review" style="background:linear-gradient(135deg,#FFD700,#FFA500);color:#4B0082;font-weight:800;padding:16px 50px;">
                    Awesome!
                </button>
            `;
            
            document.querySelector('.cancel-review').addEventListener('click', closeModal);
        }, 2000);
    });

    // Escape key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && reviewModal.classList.contains('active')) {
            closeModal();
        }
    });
});

const stars = document.querySelectorAll('.star');
const ratingInput = document.getElementById('ratingInput');

stars.forEach(star => {
    star.addEventListener('click', () => {
        ratingInput.value = star.dataset.rating;
    });
});
