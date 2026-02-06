document.addEventListener('DOMContentLoaded', function () {
    initAnimations();
    initGenderSelection();
    initLanguageSelection();
    initSkillsManagement();
    initFormInteractions();
    initProfilePictureUpload();
    initDeleteAccount();
    initAvailabilityDropdown();

    // Initialize existing remove buttons
    initExistingRemoveButtons();
});

function initExistingRemoveButtons() {
    // Initialize language remove buttons
    document.querySelectorAll('.remove-language').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent default
            e.stopPropagation(); // Stop bubbling
            const languageTag = this.parentElement;
            languageTag.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                if (languageTag.parentNode) {
                    languageTag.parentNode.removeChild(languageTag);
                }
            }, 300);
        });
    });

    // Initialize skill remove buttons
    document.querySelectorAll('.remove-skill').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent default
            e.stopPropagation(); // Stop bubbling
            const skillTag = this.parentElement;
            skillTag.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                if (skillTag.parentNode) {
                    skillTag.parentNode.removeChild(skillTag);
                }
            }, 300);
        });
    });
}

function initProfilePictureUpload() {
    const profilePhotoPreview = document.getElementById('profilePhotoPreview');
    const choosePhotoBtn = document.getElementById('choosePhotoBtn');
    const profileImageInput = document.getElementById('profileImageInput');
    const profileImage = document.getElementById('profileImage');

    if (choosePhotoBtn) {
        choosePhotoBtn.addEventListener('click', function (e) {
            e.preventDefault();
            profileImageInput.click();
        });
    }

    if (profilePhotoPreview) {
        profilePhotoPreview.addEventListener('click', function () {
            profileImageInput.click();
        });
    }

    if (profileImageInput) {
        profileImageInput.addEventListener('change', function () {
            if (this.files && this.files[0]) {
                const file = this.files[0];

                // Validate file size (5MB max)
                if (file.size > 5 * 1024 * 1024) {
                    showNotification('File too large. Maximum size is 5MB.', 'error');
                    return;
                }

                // Validate file type
                const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
                if (!validTypes.includes(file.type)) {
                    showNotification('Invalid file type. Please upload an image (JPEG, PNG, GIF, WebP).', 'error');
                    return;
                }

                const reader = new FileReader();
                reader.onload = function (e) {
                    profileImage.src = e.target.result;
                    showPhotoUploadSuccess();
                };
                reader.readAsDataURL(file);
            }
        });
    }
}

function showPhotoUploadSuccess() {
    const successMsg = document.createElement('div');
    successMsg.className = 'custom-notification success';
    successMsg.innerHTML = '<i class="fas fa-check-circle"></i> Profile picture updated!';
    document.body.appendChild(successMsg);

    setTimeout(() => {
        successMsg.remove();
    }, 3000);
}

function initAnimations() {
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach((group, index) => {
        group.style.animationDelay = `${index * 0.1}s`;
    });
}

function initGenderSelection() {
    const genderOptions = document.querySelectorAll('.gender-option');
    const genderInput = document.getElementById('genderInput');

    genderOptions.forEach(option => {
        option.addEventListener('click', function () {
            genderOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');

            if (genderInput) {
                genderInput.value = this.dataset.value;
            }
        });
    });

    // Set initial value
    if (genderInput && genderInput.value) {
        const activeOption = document.querySelector(`.gender-option[data-value="${genderInput.value}"]`);
        if (activeOption) {
            activeOption.classList.add('active');
        }
    }
}

function initLanguageSelection() {
    const languageSearch = document.querySelector('.language-search-input');
    const languageDropdown = document.querySelector('.language-dropdown');
    const languageOptions = document.querySelectorAll('.language-option');
    const addLanguageBtn = document.querySelector('.add-language-btn');
    const selectedLanguages = document.querySelector('.selected-languages');

    if (!languageSearch || !languageDropdown) return;

    // Show dropdown when focusing on search
    languageSearch.addEventListener('focus', function () {
        languageDropdown.classList.add('show');
    });

    // Hide dropdown when clicking outside
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.add-language-container')) {
            languageDropdown.classList.remove('show');
        }
    });

    // Filter languages while typing
    languageSearch.addEventListener('input', function () {
        const searchTerm = this.value.toLowerCase();
        languageOptions.forEach(option => {
            const languageName = option.querySelector('.language-name').textContent.toLowerCase();
            option.style.display = languageName.includes(searchTerm) ? 'flex' : 'none';
        });
    });

    // Select language on click
    languageOptions.forEach(option => {
        option.addEventListener('click', function () {
            languageOptions.forEach(opt => {
                opt.classList.remove('selected');
                opt.style.background = 'transparent';
            });
            this.classList.add('selected');
            this.style.background = 'rgba(168, 230, 207, 0.2)';
            languageSearch.value = this.querySelector('.language-name').textContent;
        });
    });

// Add selected language
if (addLanguageBtn) {
    addLanguageBtn.addEventListener('click', function () {
        const selectedOption = document.querySelector('.language-option.selected');
        if (selectedOption) {
            const languageId = selectedOption.dataset.id;
            const languageName = selectedOption.querySelector('.language-name').textContent;
            const languageFlag = selectedOption.querySelector('.language-flag').textContent;

            // Check if already added
            const existingLanguages = Array.from(selectedLanguages.querySelectorAll('.language-tag'));
            const isAlreadyAdded = existingLanguages.some(lang => lang.dataset.id === languageId);

            if (!isAlreadyAdded) {
                const newLanguage = document.createElement('span');
                newLanguage.className = 'language-tag';
                newLanguage.dataset.id = languageId;
                newLanguage.innerHTML = `
                    <span class="language-flag">${languageFlag}</span>
                    ${languageName}
                    <button type="button" class="remove-language">×</button>
                    <input type="hidden" name="languages[]" value="${languageId}">
                `;

                selectedLanguages.appendChild(newLanguage);

                // Add remove functionality
                newLanguage.querySelector('.remove-language').addEventListener('click', function (e) {
                    e.stopPropagation();
                    newLanguage.style.animation = 'fadeOut 0.3s ease-out';
                    setTimeout(() => {
                        if (newLanguage.parentNode) {
                            newLanguage.parentNode.removeChild(newLanguage);
                        }
                    }, 300);
                });

                // Reset selection
                languageOptions.forEach(opt => {
                    opt.classList.remove('selected');
                    opt.style.background = 'transparent';
                });
                languageSearch.value = '';
                languageDropdown.classList.remove('show');

                // Animate
                newLanguage.style.animation = 'bounceIn 0.5s ease-out';
                
                // Show success message
                showNotification(languageName + ' added successfully', 'success');
            } else {
                // SHOW ERROR MESSAGE FOR DUPLICATE
                showNotification(languageName + ' is already selected', 'error');
                
                // Optional: Highlight the already selected language
                const duplicateTag = Array.from(existingLanguages).find(lang => lang.dataset.id === languageId);
                if (duplicateTag) {
                    duplicateTag.style.animation = 'none';
                    setTimeout(() => {
                        duplicateTag.style.animation = 'pulse 0.5s ease-out';
                    }, 10);
                }
            }
        } else {
            // No language selected
            showNotification('Please select a language first', 'error');
        }
    });
}
}

function initSkillsManagement() {
    const addSkillBtn = document.querySelector('.add-skill-btn');
    const skillInput = document.querySelector('.skill-input');
    const skillsContainer = document.querySelector('.skills-container');

    if (!addSkillBtn || !skillInput) return;

    function addNewSkill() {
        const skillValue = skillInput.value.trim();
        if (!skillValue) {
            showNotification('Please enter a skill name', 'error');
            return;
        }

        // Check if skill already exists
        const existingSkills = Array.from(skillsContainer.querySelectorAll('.skill-tag'));
        const isAlreadyAdded = existingSkills.some(skill =>
            skill.textContent.replace('×', '').trim().toLowerCase() === skillValue.toLowerCase()
        );

        if (isAlreadyAdded) {
            showNotification('Skill already added', 'error');
            return;
        }

        // Create skill tag with temporary ID
        const tempId = 'new_' + Date.now();
        const newSkill = document.createElement('span');
        newSkill.className = 'skill-tag';
        newSkill.dataset.id = tempId;
        newSkill.innerHTML = `
            ${skillValue}
            <button type="button" class="remove-skill">×</button>
            <input type="hidden" name="skills[]" value="${skillValue}">
        `;

        // Insert before add-skill-container
        const addContainer = document.querySelector('.add-skill-container');
        if (addContainer) {
            skillsContainer.insertBefore(newSkill, addContainer);
        } else {
            skillsContainer.appendChild(newSkill);
        }

        // Add remove handler
        newSkill.querySelector('.remove-skill').addEventListener('click', function (e) {
            e.stopPropagation();
            newSkill.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                if (newSkill.parentNode) {
                    newSkill.parentNode.removeChild(newSkill);
                }
            }, 300);
        });

        // Animate and clear input
        newSkill.style.animation = 'bounceIn 0.5s ease-out';
        skillInput.value = '';
        console.log("Added new skill:", skillValue);
    }

    addSkillBtn.addEventListener('click', function (e) {
        e.preventDefault();
        addNewSkill();
    });

    skillInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addNewSkill();
        }
    });
}

function initFormInteractions() {
    const uploadBtn = document.getElementById('saveChangesBtn');
    const cancelBtn = document.querySelector('.cancel-btn-large');
    const formElement = document.getElementById('editProfileForm');

    if (uploadBtn && formElement) {
        // Use form submit event instead of button click
        formElement.addEventListener('submit', function (e) {
            e.preventDefault();
            handleFormSubmit();
        });
    }

    if (cancelBtn) {
        cancelBtn.addEventListener('click', function (e) {
            e.preventDefault();
            if (confirm('Are you sure you want to cancel your changes?')) {
                window.location.href = 'user_profile.php';
            }
        });
    }
}

function handleFormSubmit() {
    const formElement = document.getElementById('editProfileForm');
    const uploadBtn = document.getElementById('saveChangesBtn');

    if (!formElement || !uploadBtn) return;

    console.log("Starting form submission...");

    const formData = new FormData(formElement);

    // Debug: Check if photo is in FormData
    console.log("FormData entries:");
    for (let [key, value] of formData.entries()) {
        if (value instanceof File) {
            console.log(key + ":", value.name, value.size, value.type);
        } else {
            console.log(key + ":", value);
        }
    }

    // Add gender
    const activeGender = document.querySelector('.gender-option.active');
    if (activeGender) {
        formData.set('gender', activeGender.dataset.value);
        console.log("Gender set to:", activeGender.dataset.value);
    }

    // Add skills (text values)
    const skillTags = document.querySelectorAll('.skill-tag');
    formData.delete('skills[]'); // Clear any existing

    console.log("Skills found:", skillTags.length);
    skillTags.forEach(tag => {
        const skillText = tag.textContent.replace('×', '').trim();
        console.log("Adding skill:", skillText);
        formData.append('skills[]', skillText);
    });

    // Add languages (IDs from hidden inputs)
    const languageInputs = document.querySelectorAll('input[name="languages[]"]');
    formData.delete('languages[]'); // Clear any existing

    console.log("Languages found:", languageInputs.length);
    languageInputs.forEach(input => {
        console.log("Adding language ID:", input.value);
        formData.append('languages[]', input.value);
    });

    // Show loading
    uploadBtn.disabled = true;
    const originalText = uploadBtn.innerHTML;
    uploadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';

    // Submit form via AJAX - CORRECT PATH: ../update-profile.php
    console.log("Sending request to: ../update-profile.php");

    fetch('../update-profile.php', {
        method: 'POST',
        body: formData
    })
        .then(response => {
            console.log("Response status:", response.status, response.statusText);

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            return response.text(); // First get as text to see raw response
        })
        .then(text => {
            console.log("Raw response:", text);
            try {
                return JSON.parse(text);
            } catch (e) {
                console.error("Failed to parse JSON:", e);
                throw new Error("Invalid JSON response: " + text.substring(0, 100));
            }
        })
        .then(data => {
            console.log("Parsed response:", data);
            uploadBtn.disabled = false;
            uploadBtn.innerHTML = originalText;

            if (data.status === 'success') {
                showNotification(data.message || 'Profile updated successfully!', 'success');

                // Update profile image if changed
                if (data.profile_photo) {
                    const profileImg = document.getElementById('profileImage');
                    if (profileImg) {
                        profileImg.src = '/' + data.profile_photo;
                        console.log("Updated profile image to:", data.profile_photo);
                    }
                }

                // Redirect after delay
                setTimeout(() => {
                    window.location.href = 'user_profile.php';
                }, 1500);
            } else {
                showNotification(data.message || 'Failed to update profile', 'error');
            }
        })
        .catch(error => {
            console.error("Fetch error:", error);
            uploadBtn.disabled = false;
            uploadBtn.innerHTML = originalText;
            showNotification('Error: ' + error.message, 'error');
        });
}

function initDeleteAccount() {
    const deleteAccountBtn = document.getElementById('deleteAccountBtn');

    if (deleteAccountBtn) {
        deleteAccountBtn.addEventListener('click', function (e) {
            e.preventDefault();

            if (!confirm('⚠️ WARNING: This will permanently delete your account and all your data. This action cannot be undone!\n\nAre you absolutely sure?')) {
                return;
            }

            const password = prompt('Please enter your password to confirm account deletion:');
            if (!password) return;

            // Show loading
            deleteAccountBtn.disabled = true;
            const originalText = deleteAccountBtn.innerHTML;
            deleteAccountBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Deleting...';

            // Send delete request - CORRECT PATH: ../delete-profile.php
            console.log("Sending delete request to: ../delete-profile.php");

            fetch('../delete-profile.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ password: password })
            })
                .then(response => {
                    console.log("Delete response status:", response.status, response.statusText);
                    if (!response.ok) {
                        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                    }
                    return response.json();
                })
                .then(data => {
                    if (data.status === 'success') {
                        showNotification('Account deleted successfully', 'success');
                        setTimeout(() => {
                            window.location.href = '/Monovent/index.php';
                        }, 2000);
                    } else {
                        deleteAccountBtn.disabled = false;
                        deleteAccountBtn.innerHTML = originalText;
                        showNotification(data.message || 'Failed to delete account', 'error');
                    }
                })
                .catch(error => {
                    console.error("Delete error:", error);
                    deleteAccountBtn.disabled = false;
                    deleteAccountBtn.innerHTML = originalText;
                    showNotification('Error: ' + error.message, 'error');
                });
        });
    }
}

function initAvailabilityDropdown() {
    const availabilitySelect = document.querySelector('.availability-select');
    if (!availabilitySelect) return;

    // Set initial size
    availabilitySelect.size = 1;

    availabilitySelect.addEventListener('focus', function () {
        this.size = 5;
    });

    availabilitySelect.addEventListener('blur', function () {
        setTimeout(() => {
            this.size = 1;
        }, 200);
    });

    availabilitySelect.addEventListener('change', function () {
        this.size = 1;
        this.blur();
    });
}

function showNotification(message, type = 'error') {
    // Remove existing notifications
    document.querySelectorAll('.custom-notification').forEach(notification => {
        notification.remove();
    });

    const notification = document.createElement('div');
    notification.className = `custom-notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle'}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 5000);
}

// Add CSS styles
const style = document.createElement('style');
style.textContent = `
    .custom-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.5s ease-out;
        font-weight: 500;
        max-width: 300px;
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .custom-notification.success {
        background: linear-gradient(45deg, #a8e6cf, #88d8b0);
        color: #2d5016;
    }
    
    .custom-notification.error {
        background: linear-gradient(45deg, #ff6b6b, #ff8e8e);
        color: white;
    }
    
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    @keyframes bounceIn {
        0% { transform: scale(0.5); opacity: 0; }
        70% { transform: scale(1.1); }
        100% { transform: scale(1); opacity: 1; }
    }
    
    .skill-tag, .language-tag {
        animation: bounceIn 0.5s ease-out;
    }
`;
document.head.appendChild(style);