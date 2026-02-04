document.addEventListener('DOMContentLoaded', function () {

    initAnimations();
    initGenderSelection();
    initLanguageSelection();
    initSkillsManagement();
    initFormInteractions();
    initProfilePictureUpload();

    // Fix for dropdown visibility issues
    const allSelects = document.querySelectorAll('.form-select');
    allSelects.forEach(select => {
        select.addEventListener('focus', function () {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
        });
        select.addEventListener('blur', function () {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        });
    });
    // Languages
    document.querySelector('.selected-languages').addEventListener('click', function (e) {
        if (e.target.classList.contains('remove-language')) {
            const tag = e.target.parentElement;
            tag.remove(); // removes instantly
        }
    });

    // Skills
    document.querySelector('.skills-container').addEventListener('click', function (e) {
        if (e.target.classList.contains('remove-skill')) {
            const tag = e.target.parentElement;
            tag.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => tag.remove(), 300);
        }
    });

});

function initProfilePictureUpload() {
    const profilePhotoPreview = document.getElementById('profilePhotoPreview');
    const choosePhotoBtn = document.getElementById('choosePhotoBtn');
    const profileImageInput = document.getElementById('profileImageInput');
    const profileImage = document.getElementById('profileImage');

    choosePhotoBtn.addEventListener('click', function (e) {
        e.preventDefault();
        profileImageInput.click();
    });

    profilePhotoPreview.addEventListener('click', function () {
        profileImageInput.click();
    });

    profileImageInput.addEventListener('change', function () {
        if (this.files && this.files[0]) {
            const file = this.files[0];
            const reader = new FileReader();

            reader.onload = function (e) {
                profileImage.src = e.target.result;
                showPhotoUploadSuccess();
            };

            reader.readAsDataURL(file);
        }
    });
}

function showPhotoUploadSuccess() {
    const successMsg = document.createElement('div');
    successMsg.style.cssText = `
        position: fixed; top: 20px; right: 20px;
        background: linear-gradient(45deg, #a8e6cf, #88d8b0);
        color: #2d5016; padding: 10px 15px;
        border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000; animation: slideIn 0.5s ease-out;
        font-weight: 500; font-size: 14px;
    `;
    successMsg.innerHTML = '<i class="fas fa-check-circle"></i> Profile picture updated!';
    document.body.appendChild(successMsg);

    setTimeout(() => {
        successMsg.style.animation = 'slideOut 0.5s ease-in';
        setTimeout(() => successMsg.remove(), 500);
    }, 2000);
}

function showPhotoUploadSuccess() {
    const successMsg = document.createElement('div');
    successMsg.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #a8e6cf, #88d8b0);
        color: #2d5016;
        padding: 10px 15px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.5s ease-out;
        font-weight: 500;
        font-size: 14px;
    `;
    successMsg.innerHTML = '<i class="fas fa-check-circle"></i> Profile picture updated!';

    document.body.appendChild(successMsg);

    setTimeout(() => {
        successMsg.style.animation = 'slideOut 0.5s ease-in';
        setTimeout(() => {
            if (successMsg.parentNode) {
                successMsg.parentNode.removeChild(successMsg);
            }
        }, 500);
    }, 3000);
}


function initAnimations() {
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach((group, index) => {
        group.style.animationDelay = `${index * 0.1}s`;
    });

    // Add hover animations to all interactive elements
    const interactiveElements = document.querySelectorAll('button, input, select, textarea, .photo-btn, .gender-option, .skill-tag, .language-tag');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-2px)';
        });
        element.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });
}

function initGenderSelection() {
    const genderOptions = document.querySelectorAll('.gender-option');
    const genderInput = document.getElementById('genderInput'); // hidden input

    genderOptions.forEach(option => {
        option.addEventListener('click', function (event) {
            // Remove active from all
            genderOptions.forEach(opt => opt.classList.remove('active'));

            // Add active to clicked
            this.classList.add('active');

            // Update hidden input to match DB enum format
            if (genderInput) {
                genderInput.value = this.dataset.value.charAt(0).toUpperCase() + this.dataset.value.slice(1);
            }
        });
    });

    // Initialize hidden input with current active option
    const activeGender = document.querySelector('.gender-option.active');
    if (activeGender && genderInput) {
        genderInput.value = activeGender.dataset.value.charAt(0).toUpperCase() + activeGender.dataset.value.slice(1);
    }
}



function createRippleEffect(element , event) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    element.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

function initLanguageSelection() {
    const languageSearch = document.querySelector('.language-search-input');
    const languageDropdown = document.querySelector('.language-dropdown');
    const languageOptions = document.querySelectorAll('.language-option');
    const addLanguageBtn = document.querySelector('.add-language-btn');
    const selectedLanguages = document.querySelector('.selected-languages');

    // Show dropdown when focusing on search
    languageSearch.addEventListener('focus', function () {
        languageDropdown.classList.add('show');
        this.parentElement.style.zIndex = '1000';
    });

    // Hide dropdown when clicking outside
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.add-language-container')) {
            languageDropdown.classList.remove('show');
            document.querySelector('.language-search-container').style.zIndex = '1';
        }
    });

    // Filter languages while typing
    languageSearch.addEventListener('input', function () {
        const searchTerm = this.value.toLowerCase();
        let hasVisibleOptions = false;

        languageOptions.forEach(option => {
            const languageName = option.querySelector('.language-name').textContent.toLowerCase();
            if (languageName.includes(searchTerm)) {
                option.style.display = 'flex';
                hasVisibleOptions = true;

                // Highlight matching text
                const text = option.querySelector('.language-name');
                const originalText = text.textContent;
                const index = originalText.toLowerCase().indexOf(searchTerm);

                if (index !== -1 && searchTerm.length > 0) {
                    const highlightedText =
                        originalText.substring(0, index) +
                        '<mark>' + originalText.substring(index, index + searchTerm.length) + '</mark>' +
                        originalText.substring(index + searchTerm.length);
                    text.innerHTML = highlightedText;
                } else {
                    text.textContent = originalText;
                }
            } else {
                option.style.display = 'none';
                const text = option.querySelector('.language-name');
                text.textContent = text.textContent; // Reset highlighting
            }
        });

        // Show no results message if no options match
        if (!hasVisibleOptions && searchTerm.length > 0) {
            if (!document.querySelector('.no-results')) {
                const noResults = document.createElement('div');
                noResults.className = 'no-results';
                noResults.textContent = 'No languages found';
                noResults.style.padding = '10px';
                noResults.style.textAlign = 'center';
                noResults.style.color = 'rgba(255, 255, 255, 0.6)';
                languageDropdown.appendChild(noResults);
            }
        } else {
            const noResults = document.querySelector('.no-results');
            if (noResults) noResults.remove();
        }
    });

    // Select language on click
    languageOptions.forEach(option => {
        option.addEventListener('click', function () {
            const languageId = this.dataset.id; // MUST exist in HTML
            const languageName = this.querySelector('.language-name').textContent;
            const languageFlag = this.querySelector('.language-flag').textContent;


            // Add selected style with animation
            languageOptions.forEach(opt => {
                opt.classList.remove('selected');
                opt.style.background = 'transparent';
            });
            this.classList.add('selected');
            this.style.background = 'rgba(168, 230, 207, 0.2)';

            // Update search input
            languageSearch.value = languageName;

            // Add selection animation
            this.style.animation = 'pulse 0.3s ease-out';
            setTimeout(() => {
                this.style.animation = '';
            }, 300);
        });
    });

    // Add selected language
    // Add selected language
    addLanguageBtn.addEventListener('click', function () {
        const selectedOption = document.querySelector('.language-option.selected');

        if (selectedOption) {
            const languageId = selectedOption.dataset.id;
            const languageName = selectedOption.querySelector('.language-name').textContent;
            const languageFlag = selectedOption.querySelector('.language-flag').textContent;

            // Check if language is already added
            const existingLanguages = Array.from(selectedLanguages.querySelectorAll('.language-tag'));
            const isAlreadyAdded = existingLanguages.some(lang =>
                lang.dataset.id === languageId
            );


            if (!isAlreadyAdded) {
                const newLanguage = document.createElement('span');
                newLanguage.className = 'language-tag';
                // REMOVED FLAG - just show language name
                newLanguage.dataset.id = languageId;
                newLanguage.innerHTML = `
    <span class="language-flag">${languageFlag}</span>
    ${languageName}
    <button type="button" class="remove-language">×</button>
    <input type="hidden" name="languages[]" value="${languageId}">
`;

                selectedLanguages.appendChild(newLanguage);

                // Add remove functionality
                newLanguage.querySelector('.remove-language').addEventListener('click', function () {
                    newLanguage.style.animation = 'fadeOut 0.3s ease-out';
                    setTimeout(() => {
                        newLanguage.remove();
                    }, 300);
                });

                // Reset selection
                languageOptions.forEach(opt => {
                    opt.classList.remove('selected');
                    opt.style.background = 'transparent';
                });
                languageSearch.value = '';
                languageDropdown.classList.remove('show');

                // Add animation
                newLanguage.style.animation = 'bounceIn 0.5s ease-out';

                // Add success feedback
                addLanguageBtn.innerHTML = '<i class="fas fa-check"></i> Added!';
                addLanguageBtn.style.background = 'rgba(168, 230, 207, 0.3)';

                setTimeout(() => {
                    addLanguageBtn.innerHTML = '<i class="fas fa-plus"></i> Add Language';
                    addLanguageBtn.style.background = '';
                }, 1500);
            } else {
                // Language already exists feedback
                addLanguageBtn.innerHTML = '<i class="fas fa-exclamation"></i> Already added';
                addLanguageBtn.style.background = 'rgba(255, 193, 7, 0.3)';

                setTimeout(() => {
                    addLanguageBtn.innerHTML = '<i class="fas fa-plus"></i> Add Language';
                    addLanguageBtn.style.background = '';
                }, 1500);
            }
        } else {
            // No language selected feedback
            addLanguageBtn.innerHTML = '<i class="fas fa-exclamation"></i> Select a language';
            addLanguageBtn.style.background = 'rgba(255, 193, 7, 0.3)';

            setTimeout(() => {
                addLanguageBtn.innerHTML = '<i class="fas fa-plus"></i> Add Language';
                addLanguageBtn.style.background = '';
            }, 1500);
        }
    });

    // Keyboard navigation for language dropdown
    languageSearch.addEventListener('keydown', function (e) {
        const visibleOptions = Array.from(languageOptions).filter(opt =>
            opt.style.display !== 'none'
        );

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            const currentSelected = document.querySelector('.language-option.selected');
            let nextIndex = 0;

            if (currentSelected) {
                const currentIndex = visibleOptions.indexOf(currentSelected);
                nextIndex = (currentIndex + 1) % visibleOptions.length;
            }

            visibleOptions[nextIndex].click();
            visibleOptions[nextIndex].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            const currentSelected = document.querySelector('.language-option.selected');
            let nextIndex = visibleOptions.length - 1;

            if (currentSelected) {
                const currentIndex = visibleOptions.indexOf(currentSelected);
                nextIndex = (currentIndex - 1 + visibleOptions.length) % visibleOptions.length;
            }

            visibleOptions[nextIndex].click();
            visibleOptions[nextIndex].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter') {
            e.preventDefault();
            addLanguageBtn.click();
        }
    });
}

function initSkillsManagement() {
    const addSkillBtn = document.querySelector('.add-skill-btn');
    const skillInput = document.querySelector('.skill-input');
    const skillsContainer = document.querySelector('.skills-container');

    function addNewSkill() {
        const skillValue = skillInput.value.trim();
        if (!skillValue) return; // ignore empty

        // Prevent duplicates
        const existingSkills = Array.from(skillsContainer.querySelectorAll('.skill-tag'));
        const isAlreadyAdded = existingSkills.some(skill =>
            skill.textContent.replace('×', '').trim().toLowerCase() === skillValue.toLowerCase()
        );
        if (isAlreadyAdded) return;

        // Create tag
        const newSkill = document.createElement('span');
        newSkill.className = 'skill-tag';
        newSkill.innerHTML = `${skillValue} <button type="button" class="remove-skill">×</button>`;

        // Insert before input container
        skillsContainer.insertBefore(newSkill, document.querySelector('.add-skill-container'));

        // Add remove handler
        newSkill.querySelector('.remove-skill').addEventListener('click', function () {
            newSkill.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => newSkill.remove(), 300);
        });

        // Animate & clear input
        newSkill.style.animation = 'bounceIn 0.5s ease-out';
        skillInput.value = '';
    }

    addSkillBtn.addEventListener('click', function (e) {
        e.preventDefault(); // prevent page refresh
        addNewSkill();
    });

    skillInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault(); // prevent form submit
            addNewSkill();
        }
    });
}

/*
function showFieldError(input, message) {
    clearFieldError(input);
    input.style.borderColor = '#ff6b6b';
    input.style.boxShadow = '0 0 0 2px rgba(255, 107, 107, 0.3)';

    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.color = '#ff6b6b';
    errorDiv.style.fontSize = '12px';
    errorDiv.style.marginTop = '5px';

    input.parentNode.appendChild(errorDiv);
}*/

/*
function saveProfileData() {
    if (!validateForm()) {
        // Scroll to first error
        const firstError = document.querySelector('.field-error, .container-error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // Show error message
        showNotification('Please fix the errors before saving', 'error');
        return false;
    }

    const formData = collectFormData();
    // localStorage.setItem('profileData', JSON.stringify(formData));
    console.log('Profile data saved:', formData);

    // CRITICAL FIX: Always save the current profile picture
    const profileImage = document.getElementById('profileImage');
    if (profileImage) {
        localStorage.setItem('profilePicture', profileImage.src);
        console.log('Profile picture saved:', profileImage.src.substring(0, 50) + '...');
    } else {
        console.log('WARNING: Profile image element not found for saving');
    }

    return true;
}
*/
function initFormInteractions() {
    const uploadBtn = document.getElementById('saveChangesBtn');
    const cancelBtn = document.querySelector('.cancel-btn-large');
    const formElement = document.getElementById('editProfileForm');

    if (uploadBtn && formElement) {
        uploadBtn.addEventListener('click', function (e) {
            e.preventDefault();

            const formData = new FormData(formElement);

            // --- Gender ---
            const gender = document.querySelector('.gender-option.active')?.dataset.value;
            if (gender) {
                // Capitalize first letter to match DB enum
                formData.set('gender', gender.charAt(0).toUpperCase() + gender.slice(1));
            }

            // --- Skills ---
            const skills = Array.from(document.querySelectorAll('.skill-tag')).map(tag =>
                tag.textContent.replace('×', '').trim()
            );
            skills.forEach(skill => formData.append('skills[]', skill));

            // --- Languages ---
            const languages = Array.from(document.querySelectorAll('.language-tag input[name="languages[]"]')).map(input => input.value);
            languages.forEach(lang => formData.append('languages[]', lang));

            // --- Profile Picture ---
            const profileImageInput = document.getElementById('profileImageInput');
            if (profileImageInput && profileImageInput.files[0]) {
                formData.append('profile_picture', profileImageInput.files[0]);
            }

            // --- Disable button + show loading ---
            uploadBtn.disabled = true;
            uploadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';

            // --- AJAX request ---
            fetch('../update-profile.php', {
                method: 'POST',
                body: formData
            })
            .then(res => res.json())
            .then(data => {
                uploadBtn.disabled = false;

                if (data.status === 'success') {
                    uploadBtn.innerHTML = '<i class="fas fa-check"></i> Saved!';
                    showNotification(data.message || 'Profile updated successfully', 'success');

                    // Redirect to user profile after short delay
                    setTimeout(() => {
                        window.location.href = 'user_profile.php';
                    }, 800);
                } else {
                    uploadBtn.innerHTML = 'Save Changes';
                    showNotification(data.message || 'Update failed', 'error');
                }
            })
            .catch(() => {
                uploadBtn.disabled = false;
                uploadBtn.innerHTML = 'Save Changes';
                showNotification('Server error. Try again.', 'error');
            });
        });
    }

    // --- Cancel button ---
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function (e) {
            e.preventDefault();

            if (confirm('Are you sure you want to cancel your changes?')) {
                window.location.href = 'user_profile.php';
            }
        });
    }
}



function showNotification(message, type = 'error') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? 'linear-gradient(45deg, #ff6b6b, #ff8e8e)' : 'linear-gradient(45deg, #a8e6cf, #88d8b0)'};
        color: ${type === 'error' ? '#fff' : '#2d5016'};
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.5s ease-out;
        font-weight: 500;
        max-width: 300px;
    `;
    notification.innerHTML = `
        <i class="fas ${type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle'}"></i>
        ${message}
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 500);
    }, 5000);
}

// Add CSS for error styles and animations
const errorStyles = document.createElement('style');
errorStyles.textContent = `
    .field-error {
        color: #ff6b6b !important;
        font-size: 12px;
        margin-top: 5px;
        animation: shake 0.5s ease-in-out;
        display: block;
    }
    
    .container-error {
        color: #ff6b6b !important;
        font-size: 12px;
        margin-top: 8px;
        padding: 5px 10px;
        background: rgba(255, 107, 107, 0.1);
        border-radius: 4px;
        border-left: 3px solid #ff6b6b;
    }
    
    .error-highlight {
        border-color: #ff6b6b !important;
        border-width: 2px !important;
        border-style: solid !important;
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    /* Input error states */
    .form-input:invalid,
    .form-textarea:invalid {
        border-color: #ff6b6b !important;
        box-shadow: 0 0 0 2px rgba(255, 107, 107, 0.3) !important;
    }
    
    .form-input:valid,
    .form-textarea:valid {
        border-color: #a8e6cf !important;
    }
`;
document.head.appendChild(errorStyles);

// Initialize existing remove buttons for languages
document.querySelectorAll('.remove-language').forEach(button => {
    button.addEventListener('click', function () {
        const languageTag = this.parentElement;
        languageTag.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            languageTag.remove();
        }, 300);
    });
});

// Availability dropdown functionality
const availabilitySelect = document.querySelector('.availability-select');

// Set initial size to show all options
availabilitySelect.size = 5;

// Close dropdown when clicking outside
document.addEventListener('click', function (e) {
    if (!e.target.closest('.availability-container')) {
        availabilitySelect.size = 1;
    }
});

// Open dropdown when clicking on it
availabilitySelect.addEventListener('click', function () {
    this.size = 5;
});

// Keep open when focused
availabilitySelect.addEventListener('focus', function () {
    this.size = 5;
});

// Close when losing focus
availabilitySelect.addEventListener('blur', function () {
    setTimeout(() => {
        this.size = 1;
    }, 200);
});

// Close when an option is selected
availabilitySelect.addEventListener('change', function () {
    this.size = 1;
});



// Close modal when clicking outside
modal.addEventListener('click', function (e) {
    if (e.target === modal) {
        modal.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
});

// Escape key to close modal
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal) {
        modal.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
});

// Delete Account Button
const deleteAccountBtn = document.getElementById('deleteAccountBtn');
if (deleteAccountBtn) {
    deleteAccountBtn.addEventListener('click', () => {
        if (!confirm('This action is irreversible. Delete your account?')) return;

        fetch('../delete-profile.php', { method: 'POST' })
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success') {
                    alert('Account deleted successfully');
                    window.location.href = '/Monovent/index.php';
                } else {
                    alert(data.message || 'Error deleting account');
                }
            })
            .catch(() => alert('Error deleting account. Please try again.'));
    });
}
