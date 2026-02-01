document.addEventListener('DOMContentLoaded', function () {

    initAnimations();
    initGenderSelection();
    initLanguageSelection();
    initSkillsManagement();
    loadSavedProfileData();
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
   

});

function initProfilePictureUpload() {
    const profilePhotoPreview = document.getElementById('profilePhotoPreview');
    const choosePhotoBtn = document.getElementById('choosePhotoBtn');
    const profileImageInput = document.getElementById('profileImageInput');
    const profileImage = document.getElementById('profileImage');

    // Choose photo functionality using existing file input
    choosePhotoBtn.addEventListener('click', function (e) {
        e.preventDefault();
        profileImageInput.click(); // Use the existing file input
    });

    // Handle file selection from the existing input
    profileImageInput.addEventListener('change', function () {
        if (this.files && this.files[0]) {
            const file = this.files[0];
            const reader = new FileReader();

            reader.onload = function (e) {
                // Update the profile image
                profileImage.src = e.target.result;

                // Save to localStorage for profile page
                localStorage.setItem('profilePicture', e.target.result);

                showPhotoUploadSuccess();
            };

            reader.readAsDataURL(file);
        }
    });

    // Optional: Add click functionality to the profile photo preview itself
    profilePhotoPreview.addEventListener('click', function () {
        profileImageInput.click();
    });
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

function loadSavedProfileData() {
    const savedData = localStorage.getItem('profileData');
    const savedPicture = localStorage.getItem('profilePicture');

    // Load profile picture
    if (savedPicture) {
        const profileImg = document.querySelector('.profile-photo-preview img');
        profileImg.src = savedPicture;
    }

    if (savedData) {
        try {
            const profileData = JSON.parse(savedData);

            // Populate form fields with saved data
            if (profileData.fullName) document.querySelector('input[data-field="fullName"]').value = profileData.fullName;
            if (profileData.phone) document.querySelector('input[data-field="phone"]').value = profileData.phone;
            if (profileData.email) document.querySelector('input[data-field="email"]').value = profileData.email;
            if (profileData.dob) document.querySelector('input[data-field="dob"]').value = profileData.dob;
            if (profileData.age) document.querySelector('input[data-field="age"]').value = profileData.age;
            if (profileData.location) document.querySelector('input[data-field="location"]').value = profileData.location;
            if (profileData.experience) document.querySelector('input[data-field="experience"]').value = profileData.experience;
            if (profileData.about) document.querySelector('textarea[data-field="about"]').value = profileData.about;
            if (profileData.university) document.querySelector('input[data-field="university"]').value = profileData.university;
            if (profileData.qualifications) document.querySelector('input[data-field="qualifications"]').value = profileData.qualifications;
            // Set availability
            if (profileData.availability) {
                const availabilitySelect = document.querySelector('.availability-select');
                availabilitySelect.value = profileData.availability;
            }

            // Set gender
            if (profileData.gender) {
                document.querySelectorAll('.gender-option').forEach(option => {
                    option.classList.remove('active');
                    if (option.getAttribute('data-value') === profileData.gender) {
                        option.classList.add('active');
                    }
                });
            }

            // Load skills
            if (profileData.skills && profileData.skills.length > 0) {
                const skillsContainer = document.querySelector('.skills-container');
                document.querySelectorAll('.skill-tag').forEach(tag => tag.remove());

                profileData.skills.forEach(skill => {
                    if (skill && skill.trim() !== '') {
                        const newSkill = document.createElement('span');
                        newSkill.className = 'skill-tag';
                        newSkill.innerHTML = `${skill} <button class="remove-skill">×</button>`;
                        skillsContainer.insertBefore(newSkill, document.querySelector('.add-skill-container'));

                        // Add remove functionality
                        newSkill.querySelector('.remove-skill').addEventListener('click', function () {
                            newSkill.style.animation = 'fadeOut 0.3s ease-out';
                            setTimeout(() => {
                                newSkill.remove();
                            }, 300);
                        });
                    }
                });
            }

            // Load languages
            // Load languages
            if (profileData.languages && profileData.languages.length > 0) {
                const selectedLanguages = document.querySelector('.selected-languages');
                // Clear existing languages
                selectedLanguages.innerHTML = '';

                profileData.languages.forEach(lang => {
                    // Handle both string and object formats
                    const languageName = typeof lang === 'object' ? lang.name : lang;

                    const newLanguage = document.createElement('span');
                    newLanguage.className = 'language-tag';
                    // REMOVED FLAG - just show language name
                    newLanguage.innerHTML = `${languageName} <button class="remove-language">×</button>`;
                    selectedLanguages.appendChild(newLanguage);

                    // Add remove functionality
                    newLanguage.querySelector('.remove-language').addEventListener('click', function () {
                        newLanguage.style.animation = 'fadeOut 0.3s ease-out';
                        setTimeout(() => {
                            newLanguage.remove();
                        }, 300);
                    });
                });
            }

            // Load social media links
            if (profileData.github) document.querySelector('input[data-field="github"]').value = profileData.github;
            if (profileData.twitter) document.querySelector('input[data-field="twitter"]').value = profileData.twitter;
            if (profileData.instagram) document.querySelector('input[data-field="instagram"]').value = profileData.instagram;
            if (profileData.linkedin) document.querySelector('input[data-field="linkedin"]').value = profileData.linkedin;
            if (profileData.facebook) document.querySelector('input[data-field="facebook"]').value = profileData.facebook;
            if (profileData.pinterest) document.querySelector('input[data-field="pinterest"]').value = profileData.pinterest;

            console.log('Loaded saved profile data');
        } catch (error) {
            console.error('Error loading saved profile data:', error);
        }
    }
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

    genderOptions.forEach(option => {
        option.addEventListener('click', function () {
            // Remove active class from all options
            genderOptions.forEach(opt => {
                opt.classList.remove('active');
                opt.style.transform = 'scale(1)';
            });

            // Add active class to clicked option
            this.classList.add('active');

            // Add bounce animation
            this.style.animation = 'bounceIn 0.5s ease-out';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);

            // Add ripple effect
            createRippleEffect(this);
        });
    });
}

function createRippleEffect(element) {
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
            const languageName = selectedOption.querySelector('.language-name').textContent;

            // Check if language is already added
            const existingLanguages = Array.from(selectedLanguages.querySelectorAll('.language-tag'));
            const isAlreadyAdded = existingLanguages.some(lang =>
                lang.textContent.includes(languageName)
            );

            if (!isAlreadyAdded) {
                const newLanguage = document.createElement('span');
                newLanguage.className = 'language-tag';
                // REMOVED FLAG - just show language name
                newLanguage.innerHTML = `${languageName} <button class="remove-language">×</button>`;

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

    // Add skill functionality
    addSkillBtn.addEventListener('click', function () {
        addNewSkill();
    });

    // Add skill on Enter key
    skillInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addNewSkill();
        }
    });

    function addNewSkill() {
        const skillValue = skillInput.value.trim();
        if (skillValue !== '') {
            // Check if skill already exists
            const existingSkills = Array.from(skillsContainer.querySelectorAll('.skill-tag'));
            const isAlreadyAdded = existingSkills.some(skill =>
                skill.textContent.replace('×', '').trim().toLowerCase() === skillValue.toLowerCase()
            );

            if (!isAlreadyAdded) {
                const newSkill = document.createElement('span');
                newSkill.className = 'skill-tag';
                newSkill.innerHTML = `${skillValue} <button class="remove-skill">×</button>`;
                skillsContainer.insertBefore(newSkill, document.querySelector('.add-skill-container'));

                // Add remove functionality
                newSkill.querySelector('.remove-skill').addEventListener('click', function () {
                    newSkill.style.animation = 'fadeOut 0.3s ease-out';
                    setTimeout(() => {
                        newSkill.remove();
                    }, 300);
                });

                // Clear input and add animation
                skillInput.value = '';
                newSkill.style.animation = 'bounceIn 0.5s ease-out';

                // Success feedback
                const originalText = addSkillBtn.textContent;
                addSkillBtn.textContent = 'Added!';
                addSkillBtn.style.background = 'rgba(168, 230, 207, 0.3)';

                setTimeout(() => {
                    addSkillBtn.textContent = originalText;
                    addSkillBtn.style.background = '';
                }, 1000);
            } else {
                // Skill already exists feedback
                skillInput.style.borderColor = 'rgba(255, 193, 7, 0.5)';
                skillInput.style.animation = 'shake 0.5s ease-out';

                setTimeout(() => {
                    skillInput.style.borderColor = '';
                    skillInput.style.animation = '';
                }, 500);
            }
        }
    }

    // Initialize existing remove buttons
    document.querySelectorAll('.remove-skill').forEach(button => {
        button.addEventListener('click', function () {
            const skillTag = this.parentElement;
            skillTag.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                skillTag.remove();
            }, 300);
        });
    });
}

// FORM VALIDATION AND DATA SAVING FUNCTIONS
function validateForm() {
    let isValid = true;

    // Clear all previous errors first
    clearAllFieldErrors();

    // Required fields validation
    const requiredFields = [
        { selector: 'input[data-field="fullName"]', name: 'Full Name' },
        { selector: 'input[data-field="phone"]', name: 'Phone Number' },
        { selector: 'input[data-field="email"]', name: 'Email Address' },
        { selector: 'input[data-field="age"]', name: 'Age' },
        { selector: 'input[data-field="location"]', name: 'Location' },
        { selector: 'input[data-field="experience"]', name: 'Years Experience' },
        { selector: 'input[data-field="university"]', name: 'University' },
        { selector: 'input[data-field="qualifications"]', name: 'Qualifications' }
        // Removed About from required fields
    ];

    requiredFields.forEach(field => {
        const input = document.querySelector(field.selector);
        if (input && !input.value.trim()) {
            showFieldError(input, `${field.name} is required`);
            isValid = false;
        }
    });

    // Phone number validation (numbers only, minimum length)
    const phoneInput = document.querySelector('input[data-field="phone"]');
    if (phoneInput && phoneInput.value.trim()) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        const digitsOnly = phoneInput.value.replace(/\D/g, '');

        if (!phoneRegex.test(phoneInput.value)) {
            showFieldError(phoneInput, 'Phone number can only contain numbers, spaces, hyphens, and parentheses');
            isValid = false;
        } else if (digitsOnly.length < 8) {
            showFieldError(phoneInput, 'Phone number must contain at least 8 digits');
            isValid = false;
        }
    }

    // Email validation
    const emailInput = document.querySelector('input[data-field="email"]');
    if (emailInput && emailInput.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            showFieldError(emailInput, 'Please enter a valid email address (e.g., user@example.com)');
            isValid = false;
        }
    }

    // Age validation (must be number between 16 and 100)
    // Age validation (must be number between 16 and 120)
    const ageInput = document.querySelector('input[data-field="age"]');
    if (ageInput && ageInput.value.trim()) {
        const age = parseInt(ageInput.value);
        if (isNaN(age)) {
            showFieldError(ageInput, 'Age must be a number');
            isValid = false;
        } else if (age < 16) {
            showFieldError(ageInput, 'Age must be at least 16 years');
            isValid = false;
        } else if (age > 120) {
            showFieldError(ageInput, 'Age must be less than 120 years');
            isValid = false;
        }
    }

    // Years experience validation (must be number between 0 and 60)
    const experienceInput = document.querySelector('input[data-field="experience"]');
    if (experienceInput && experienceInput.value.trim()) {
        const experience = parseInt(experienceInput.value);
        if (isNaN(experience)) {
            showFieldError(experienceInput, 'Years experience must be a number');
            isValid = false;
        } else if (experience < 0) {
            showFieldError(experienceInput, 'Years experience cannot be negative');
            isValid = false;
        } else if (experience > 60) {
            showFieldError(experienceInput, 'Years experience must be less than 60');
            isValid = false;
        }
    }

    // Date of birth validation (must be in the past and reasonable age)
    const dobInput = document.querySelector('input[data-field="dob"]');
    if (dobInput && dobInput.value) {
        const dob = new Date(dobInput.value);
        const today = new Date();
        const minDate = new Date();
        minDate.setFullYear(today.getFullYear() - 100); // 100 years ago
        const maxDate = new Date();
        maxDate.setFullYear(today.getFullYear() - 16); // 16 years ago

        if (dob > today) {
            showFieldError(dobInput, 'Date of birth cannot be in the future');
            isValid = false;
        } else if (dob < minDate) {
            showFieldError(dobInput, 'Date of birth seems too far in the past');
            isValid = false;
        } else if (dob > maxDate) {
            showFieldError(dobInput, 'You must be at least 16 years old');
            isValid = false;
        }
    }

    // URL validation for social media links
    const urlFields = [
        { selector: 'input[data-field="github"]', name: 'GitHub' },
        { selector: 'input[data-field="twitter"]', name: 'Twitter' },
        { selector: 'input[data-field="instagram"]', name: 'Instagram' },
        { selector: 'input[data-field="linkedin"]', name: 'LinkedIn' },
        { selector: 'input[data-field="facebook"]', name: 'Facebook' },
        { selector: 'input[data-field="pinterest"]', name: 'Pinterest' }
    ];

    urlFields.forEach(field => {
        const input = document.querySelector(field.selector);
        if (input && input.value.trim()) {
            const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
            if (!urlRegex.test(input.value)) {
                showFieldError(input, `Please enter a valid ${field.name} URL`);
                isValid = false;
            }
        }
    });

    // About section validation (only if provided - no minimum length)
    const aboutInput = document.querySelector('textarea[data-field="about"]');
    if (aboutInput && aboutInput.value.trim()) {
        const aboutText = aboutInput.value.trim();
        if (aboutText.length > 1000) {
            showFieldError(aboutInput, 'About section should not exceed 1000 characters');
            isValid = false;
        }
        // Removed minimum length requirement
    }

    // Skills validation (minimum 3 skills)
    const skills = Array.from(document.querySelectorAll('.skill-tag'))
        .map(tag => tag.textContent.replace('×', '').trim())
        .filter(skill => skill !== '' && skill !== 'Add');

    if (skills.length < 3) {
        const skillsContainer = document.querySelector('.skills-container');
        showContainerError(skillsContainer, 'Please add at least 3 skills');
        isValid = false;
    }

    // Languages validation (minimum 1 language)
    const languages = Array.from(document.querySelectorAll('.language-tag'));
    if (languages.length === 0) {
        const languagesContainer = document.querySelector('.languages-container');
        showContainerError(languagesContainer, 'Please add at least 1 language');
        isValid = false;
    }

    return isValid;
}

function clearAllFieldErrors() {
    // Clear input field errors
    const allInputs = document.querySelectorAll('.form-input, .form-textarea, .form-select');
    allInputs.forEach(input => {
        clearFieldError(input);
    });

    // Clear container errors
    const containerErrors = document.querySelectorAll('.container-error');
    containerErrors.forEach(error => error.remove());

    // Remove error styles from containers
    const errorContainers = document.querySelectorAll('.error-highlight');
    errorContainers.forEach(container => {
        container.classList.remove('error-highlight');
        container.style.borderColor = '';
    });
}

function showContainerError(container, message) {
    // Remove existing error for this container
    const existingError = container.querySelector('.container-error');
    if (existingError) {
        existingError.remove();
    }

    // Add error styling to container
    container.classList.add('error-highlight');
    container.style.borderColor = '#ff6b6b';
    container.style.borderWidth = '2px';
    container.style.borderStyle = 'solid';

    // Create error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'container-error';
    errorDiv.textContent = message;
    errorDiv.style.color = '#ff6b6b';
    errorDiv.style.fontSize = '12px';
    errorDiv.style.marginTop = '8px';
    errorDiv.style.padding = '5px 10px';
    errorDiv.style.background = 'rgba(255, 107, 107, 0.1)';
    errorDiv.style.borderRadius = '4px';

    container.appendChild(errorDiv);
}

function clearFieldError(input) {
    if (!input) return;

    // Reset input styles
    input.style.borderColor = '';
    input.style.boxShadow = '';
    input.style.background = '';

    // Remove error message
    const existingError = input.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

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
}

function collectFormData() {
    // Get skills - handle both existing and newly added skills
    const skills = Array.from(document.querySelectorAll('.skill-tag'))
        .map(tag => {
            const text = tag.textContent.replace('×', '').trim();
            return text;
        })
        .filter(skill => skill !== '' && skill !== 'Add');

    // Get languages as simple strings (like skills)
    const languages = Array.from(document.querySelectorAll('.language-tag')).map(tag => {
        return tag.textContent.replace('×', '').trim();
    }).filter(lang => lang !== '');

    // If no languages selected, provide defaults
    const finalLanguages = languages.length > 0 ? languages : ['Arabic', 'English', 'French'];

    return {
        fullName: document.querySelector('input[data-field="fullName"]').value,
        phone: document.querySelector('input[data-field="phone"]').value,
        email: document.querySelector('input[data-field="email"]').value,
        dob: document.querySelector('input[data-field="dob"]').value,
        gender: document.querySelector('.gender-option.active')?.getAttribute('data-value') || 'female',
        availability: document.querySelector('.availability-select').value,
        age: document.querySelector('input[data-field="age"]').value,
        location: document.querySelector('input[data-field="location"]').value,
        experience: document.querySelector('input[data-field="experience"]').value,
        about: document.querySelector('textarea[data-field="about"]').value.trim(),
        skills: skills,
        languages: finalLanguages, // Now it's an array of strings like skills
        university: document.querySelector('input[data-field="university"]').value,
        qualifications: document.querySelector('input[data-field="qualifications"]').value,
        github: document.querySelector('input[data-field="github"]').value,
        twitter: document.querySelector('input[data-field="twitter"]').value,
        instagram: document.querySelector('input[data-field="instagram"]').value,
        linkedin: document.querySelector('input[data-field="linkedin"]').value,
        facebook: document.querySelector('input[data-field="facebook"]').value,
        pinterest: document.querySelector('input[data-field="pinterest"]').value
    };
}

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

function initFormInteractions() {
    // Add focus effects to all form inputs
    const formInputs = document.querySelectorAll('.form-input, .form-textarea, .form-select');

    formInputs.forEach(input => {
        input.addEventListener('focus', function () {
            this.parentElement.style.transform = 'translateY(-2px)';
            clearFieldError(this); // Clear error on focus
        });

        input.addEventListener('blur', function () {
            this.parentElement.style.transform = 'translateY(0)';
            // Validate individual field on blur
            validateField(this);
        });

        // Real-time validation for certain fields
        if (input.getAttribute('data-field') === 'email' ||
            input.getAttribute('data-field') === 'phone' ||
            input.type === 'url') {
            input.addEventListener('input', function () {
                validateField(this);
            });
        }
    });

    // Form submission with validation
    const uploadBtn = document.getElementById('saveChangesBtn');
    const cancelBtn = document.querySelector('.cancel-btn-large');

    if (uploadBtn) {
        uploadBtn.addEventListener('click', function (e) {
            e.preventDefault();

            if (!validateForm()) {
                showNotification('Please fix the errors before saving', 'error');
                return;
            }

            const formElement = document.getElementById('editProfileForm');
            const formData = new FormData(formElement);

            // Add dynamic data
            const gender = document.querySelector('.gender-option.active')?.dataset.value;
            formData.append('gender', gender);

            // Skills
            document.querySelectorAll('.skill-tag').forEach(tag => {
                formData.append('skills[]', tag.textContent.replace('×', '').trim());
            });

            // Languages
            document.querySelectorAll('.language-tag').forEach(tag => {
                formData.append('languages[]', tag.textContent.replace('×', '').trim());
            });

            uploadBtn.disabled = true;
            uploadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';

            fetch('/Monovent/update-profile.php', {
                method: 'POST',
                body: formData
            })
                .then(res => res.json())
                .then(data => {
                    uploadBtn.disabled = false;

                    if (data.status === 'success') {
                        uploadBtn.innerHTML = '<i class="fas fa-check"></i> Saved!';
                        showNotification('Profile updated successfully', 'success');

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

    if (cancelBtn) {
        cancelBtn.addEventListener('click', function (e) {
            e.preventDefault();

            // Show confirmation if there are unsaved changes
            const currentData = collectFormData();
            const originalData = localStorage.getItem('profileData');

            if (originalData) {
                const original = JSON.parse(originalData);
                const hasChanges = JSON.stringify(currentData) !== JSON.stringify(original);

                if (hasChanges) {
                    if (confirm('You have unsaved changes. Are you sure you want to cancel?')) {
                        window.location.href = 'user_profile.html';
                    }
                } else {
                    window.location.href = 'user_profile.html';
                }
            } else {
                window.location.href = 'user_profile.html';
            }
        });
    }
}

function validateField(input) {
    const fieldType = input.getAttribute('data-field') || input.type;

    switch (fieldType) {
        case 'phone':
            validatePhoneField(input);
            break;
        case 'email':
            validateEmailField(input);
            break;
        case 'age':
            validateAgeField(input);
            break;
        case 'experience':
            validateExperienceField(input);
            break;
        case 'url':
            validateUrlField(input);
            break;
        case 'dob':
            validateDOBField(input);
            break;
    }
}
function validatePhoneField(input) {
    if (!input.value.trim()) return;

    // Remove all non-digit characters
    const digitsOnly = input.value.replace(/\D/g, '');

    // Check if it has exactly 10 digits
    if (digitsOnly.length !== 10) {
        showFieldError(input, 'Phone number must contain exactly 10 digits');
        return;
    }

    // Check if it starts with 05, 06, or 07
    const validPrefixes = ['05', '06', '07'];
    const startsWithValidPrefix = validPrefixes.some(prefix => digitsOnly.startsWith(prefix));

    if (!startsWithValidPrefix) {
        showFieldError(input, 'Phone number must start with 05, 06, or 07');
        return;
    }

    // If all validations pass, clear any errors
    clearFieldError(input);
}

function validateEmailField(input) {
    if (!input.value.trim()) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(input.value)) {
        showFieldError(input, 'Please enter a valid email address');
    } else {
        clearFieldError(input);
    }
}

function validateAgeField(input) {
    if (!input.value.trim()) return;

    const age = parseInt(input.value);
    if (isNaN(age)) {
        showFieldError(input, 'Age must be a number');
    } else if (age < 16) {
        showFieldError(input, 'Age must be at least 16 years');
    } else if (age > 120) {
        showFieldError(input, 'Age must be less than 120 years');
    } else {
        clearFieldError(input);
    }
}

function validateExperienceField(input) {
    if (!input.value.trim()) return;

    const experience = parseInt(input.value);
    if (isNaN(experience)) {
        showFieldError(input, 'Years experience must be a number');
    } else if (experience < 0) {
        showFieldError(input, 'Years experience cannot be negative');
    } else if (experience > 60) {
        showFieldError(input, 'Years experience must be less than 60');
    } else {
        clearFieldError(input);
    }
}

function validateUrlField(input) {
    if (!input.value.trim()) return;

    const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
    if (!urlRegex.test(input.value)) {
        showFieldError(input, 'Please enter a valid URL');
    } else {
        clearFieldError(input);
    }
}

function validateDOBField(input) {
    if (!input.value) return;

    const dob = new Date(input.value);
    const today = new Date();
    const minDate = new Date();
    minDate.setFullYear(today.getFullYear() - 120); // Changed from 100 to 120
    const maxDate = new Date();
    maxDate.setFullYear(today.getFullYear() - 16);

    if (dob > today) {
        showFieldError(input, 'Date of birth cannot be in the future');
    } else if (dob < minDate) {
        showFieldError(input, 'Date of birth seems too far in the past');
    } else if (dob > maxDate) {
        showFieldError(input, 'You must be at least 16 years old');
    } else {
        clearFieldError(input);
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
