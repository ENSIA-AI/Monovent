document.addEventListener('DOMContentLoaded', function () {
    const urlParams = new URLSearchParams(window.location.search);
    const historyId = urlParams.get('id') || '0';
    const returnTo = urlParams.get('returnTo') || 'experience';
    
    console.log('Editing history item:', historyId);
    console.log('Will return to:', returnTo);
    loadHistoryItem(historyId);
    initEventListeners(historyId, returnTo);
    addRequiredAttributes();
});

function addRequiredAttributes() {
    document.getElementById('historyTitle').setAttribute('required', 'true');
    document.getElementById('historyDate').setAttribute('required', 'true');
    document.getElementById('historyDescription').setAttribute('required', 'true');
}

function validateForm() {
    let isValid = true;
    clearAllErrors();
    
    // Validate Title
    const title = document.getElementById('historyTitle');
    if (!title.value.trim()) {
        showFieldError(title, 'Project title is required');
        isValid = false;
    } else if (title.value.trim().length < 3) {
        showFieldError(title, 'Title must be at least 3 characters long');
        isValid = false;
    } else if (title.value.trim().length > 100) {
        showFieldError(title, 'Title cannot exceed 100 characters');
        isValid = false;
    }
    
    // Validate Date
    const date = document.getElementById('historyDate');
    if (!date.value) {
        showFieldError(date, 'Project date is required');
        isValid = false;
    } else {
        const selectedDate = new Date(date.value);
        const today = new Date();
        const minDate = new Date('2000-01-01');
        
        if (selectedDate > today) {
            showFieldError(date, 'Date cannot be in the future');
            isValid = false;
        } else if (selectedDate < minDate) {
            showFieldError(date, 'Date cannot be before year 2000');
            isValid = false;
        }
    }
    
    // Validate Description
    const description = document.getElementById('historyDescription');
    if (!description.value.trim()) {
        showFieldError(description, 'Project description is required');
        isValid = false;
    } else if (description.value.trim().length < 20) {
        showFieldError(description, 'Description must be at least 20 characters long');
        isValid = false;
    } else if (description.value.length > 1000) {
        showFieldError(description, 'Description cannot exceed 1000 characters');
        isValid = false;
    }
    
    // Validate Skills (at least one skill)
    const skills = Array.from(document.querySelectorAll('.skill-tag'));
    if (skills.length === 0) {
        const skillsContainer = document.querySelector('.skills-container');
        showContainerError(skillsContainer, 'Please add at least one skill');
        isValid = false;
    }
    
    // Validate URLs if provided
    const githubLink = document.getElementById('githubLink');
    const demoLink = document.getElementById('demoLink');
    const docLink = document.getElementById('docLink');
    
    if (githubLink.value.trim() && !isValidUrl(githubLink.value.trim())) {
        showFieldError(githubLink, 'Please enter a valid GitHub URL');
        isValid = false;
    }
    
    if (demoLink.value.trim() && !isValidUrl(demoLink.value.trim())) {
        showFieldError(demoLink, 'Please enter a valid demo URL');
        isValid = false;
    }
    
    if (docLink.value.trim() && !isValidUrl(docLink.value.trim())) {
        showFieldError(docLink, 'Please enter a valid documentation URL');
        isValid = false;
    }
    
    return isValid;
}

function isValidUrl(string) {
    try {
        const url = new URL(string);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (_) {
        return false;
    }
}

function showFieldError(field, message) {
    field.style.borderColor = '#ff6b6b';
    field.style.boxShadow = '0 0 0 2px rgba(255, 107, 107, 0.3)';
    
    let errorDiv = field.parentNode.querySelector('.field-error');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        field.parentNode.appendChild(errorDiv);
    }
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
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

function clearAllErrors() {
    // Clear border styles
    document.querySelectorAll('.form-input, .form-textarea').forEach(field => {
        field.style.borderColor = '';
        field.style.boxShadow = '';
    });
    
    // Clear error messages
    document.querySelectorAll('.field-error').forEach(error => {
        error.style.display = 'none';
    });
    
    // Clear container errors
    document.querySelectorAll('.container-error').forEach(error => {
        error.remove();
    });
    
    // Remove error styles from containers
    document.querySelectorAll('.error-highlight').forEach(container => {
        container.classList.remove('error-highlight');
        container.style.borderColor = '';
    });
}

function loadHistoryItem(historyId) {
    // Try to load from localStorage first (from the profile page OR full-history page)
    const currentHistoryEdit = localStorage.getItem('currentHistoryEdit');
    let historyData = null;

    if (currentHistoryEdit) {
        try {
            historyData = JSON.parse(currentHistoryEdit);
            console.log('Loaded from currentHistoryEdit:', historyData);
            
            // Clear the temporary storage after loading
            localStorage.removeItem('currentHistoryEdit');
        } catch (error) {
            console.error('Error loading current project data:', error);
        }
    }

    // If no current project found, try to load from historyData storage
    if (!historyData) {
        const savedHistory = localStorage.getItem('historyData');
        if (savedHistory) {
            try {
                const allHistory = JSON.parse(savedHistory);
                historyData = allHistory.find(item => item.id === historyId);
                console.log('Loaded from historyData:', historyData);
            } catch (error) {
                console.error('Error loading history data:', error);
            }
        }
    }

    // If still no data found, load default data based on ID
    if (!historyData) {
        historyData = getDefaultHistoryData(historyId);
        console.log('Loaded default data:', historyData);
    }

    // Populate form with history data
    populateForm(historyData);
}
function getDefaultHistoryData(historyId) {
    // Default data based on the history item ID
    const defaultData = {
        id: historyId,
        title: 'AT GDG - ENSIA',
        date: '2025-09-23',
        description: 'building a c++ program that can calculate the sum , the product , the substraction of two complex numbers',
        image: '/Monovent/img/portofolio1.jpg',
        type: 'Web Development',
        skills: ['HTML', 'CSS', 'JavaScript', 'React'],
        links: {
            github: '',
            demo: '',
            documentation: ''
        }
    };

    // Modify based on specific history ID
    switch (historyId) {
        case '1':
            defaultData.title = 'AT ETC - ENSIA';
            defaultData.date = '2025-10-07';
            defaultData.description = 'helping in the organisation of the event and designing the posters and the flyers ';
            defaultData.image = '/Monovent/img/portofolio2.jpg';
            break;
        case '2':
            defaultData.title = 'AT ABC - NHSM';
            defaultData.date = '2025-11-19';
            defaultData.description = 'building a website that help students in universities to do their mathematical homeworks';
            defaultData.image = '/Monovent/img/portofolio3.jpg';
            break;
        case '3':
            defaultData.title = 'AT EBEC - ENSIA';
            defaultData.date = '2025-12-31';
            defaultData.description = 'designing a website for managing events and searching for more informations';
            defaultData.image = '/Monovent/img/portofolio4.jpg';
            break;
    }

    return defaultData;
}

function populateForm(historyData) {
    console.log('Populating form with:', historyData);
    
    // Handle both the simple data structure (from profile page) and full data structure (from full-history)
    if (historyData.title && historyData.skills) {
        // Full data structure from full-history page or saved data
        document.getElementById('historyTitle').value = historyData.title || '';
        document.getElementById('historyDate').value = formatDateForInput(historyData.date) || '';
        document.getElementById('historyDescription').value = historyData.description || '';
        document.getElementById('historyType').value = historyData.type || 'Web Development';
        
        // Set image
        const imagePreview = document.getElementById('historyImagePreview');
        if (historyData.image && imagePreview) {
            imagePreview.src = historyData.image;
        }

        // Set skills
        const skillsContainer = document.querySelector('.skills-container');
        if (skillsContainer && historyData.skills) {
            document.querySelectorAll('.skill-tag').forEach(tag => tag.remove());
            historyData.skills.forEach(skill => {
                addSkillToContainer(skill, skillsContainer);
            });
        }

        // Set links
        if (historyData.links) {
            document.getElementById('githubLink').value = historyData.links.github || '';
            document.getElementById('demoLink').value = historyData.links.demo || '';
            document.getElementById('docLink').value = historyData.links.documentation || '';
        }
        
    } else {
        // Simple data structure from profile page
        document.getElementById('historyTitle').value = historyData.title || '';
        document.getElementById('historyDate').value = formatDateForInput(historyData.date) || '';
        document.getElementById('historyDescription').value = historyData.description || '';
        
        // Set default values for other fields
        document.getElementById('historyType').value = 'Web Development';
        
        // Set image - USE THE IMAGE FROM THE DATA (not from title mapping)
        const imagePreview = document.getElementById('historyImagePreview');
        if (historyData.image && imagePreview) {
            imagePreview.src = historyData.image;
        } else {
            // Fallback to title-based mapping only if no image in data
            const imagePath = getImagePathFromTitle(historyData.title);
            if (imagePreview && imagePath) {
                imagePreview.src = imagePath;
            }
        }
        
        // Set default skills
        const skillsContainer = document.querySelector('.skills-container');
        if (skillsContainer) {
            document.querySelectorAll('.skill-tag').forEach(tag => tag.remove());
            const defaultSkills = ['HTML', 'CSS', 'JavaScript', 'React'];
            defaultSkills.forEach(skill => {
                addSkillToContainer(skill, skillsContainer);
            });
        }
    }

    // Update character count
    updateCharacterCount();
}

// Helper function to convert date format
function formatDateForInput(dateString) {
    if (!dateString) return '';
    
    // If it's already in YYYY-MM-DD format, return as is
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        return dateString;
    }
    
    // Try to parse other date formats (like "september 23,2025")
    try {
        // Handle "september 23,2025" format
        if (dateString.toLowerCase().includes('september')) {
            return '2025-09-23';
        } else if (dateString.toLowerCase().includes('october')) {
            return '2025-10-07';
        } else if (dateString.toLowerCase().includes('november')) {
            return '2025-11-19';
        } else if (dateString.toLowerCase().includes('december')) {
            return '2025-12-31';
        }
        
        // Try general date parsing
        const date = new Date(dateString);
        if (!isNaN(date.getTime())) {
            return date.toISOString().split('T')[0];
        }
    } catch (e) {
        console.error('Error parsing date:', e);
    }
    
    // Default fallback
    return '2025-09-23';
}

// Helper function to get image path based on title
function getImagePathFromTitle(title) {
    const imageMap = {
        'AT GDG - ENSIA': '/Monovent/img/portofolio1.jpg',
        'AT ETC - ENSIA': '/Monovent/img/portofolio2.jpg',
        'AT ABC - NHSM': '/Monovent/img/portofolio3.jpg',
        'AT EBEC - ENSIA': '/Monovent/img/portofolio4.jpg'
    };
    
    return imageMap[title] || '/Monovent/img/portofolio1.jpg';
}

function initEventListeners(historyId, returnTo) {
    // Image upload functionality
    const imageInput = document.getElementById('imageInput');
    const uploadImageBtn = document.getElementById('uploadImageBtn');
    const imagePreview = document.getElementById('historyImagePreview');

    uploadImageBtn.addEventListener('click', function() {
        imageInput.click();
    });

    imagePreview.addEventListener('click', function() {
        imageInput.click();
    });

    imageInput.addEventListener('change', function(e) {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Please select a valid image file (JPEG, PNG, GIF, etc.)');
                return;
            }
            
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('Image size should be less than 5MB');
                return;
            }
            
            const reader = new FileReader();
            reader.onload = function(e) {
                // Store the full base64 image data
                imagePreview.src = e.target.result;
                
                // Show success feedback
                uploadImageBtn.innerHTML = '<i class="fas fa-check"></i> Image Updated!';
                uploadImageBtn.style.background = 'rgba(168, 230, 207, 0.3)';
                
                setTimeout(() => {
                    uploadImageBtn.innerHTML = '<i class="fas fa-upload"></i> Upload New Image';
                    uploadImageBtn.style.background = '';
                }, 2000);
            };
            reader.readAsDataURL(file);
        }
    });

    // Character count for description
    const descriptionTextarea = document.getElementById('historyDescription');
    descriptionTextarea.addEventListener('input', updateCharacterCount);

    // Real-time validation for fields
    const titleInput = document.getElementById('historyTitle');
    const dateInput = document.getElementById('historyDate');
    const githubInput = document.getElementById('githubLink');
    const demoInput = document.getElementById('demoLink');
    const docInput = document.getElementById('docLink');

    titleInput.addEventListener('blur', function() { validateField(this); });
    dateInput.addEventListener('blur', function() { validateField(this); });
    descriptionTextarea.addEventListener('blur', function() { validateField(this); });
    githubInput.addEventListener('blur', function() { validateField(this); });
    demoInput.addEventListener('blur', function() { validateField(this); });
    docInput.addEventListener('blur', function() { validateField(this); });

    // Skills management
    const addSkillBtn = document.getElementById('addHistorySkillBtn');
    const skillInput = document.getElementById('historySkillInput');

    addSkillBtn.addEventListener('click', addNewSkill);
    skillInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addNewSkill();
        }
    });

    // Save button - FIXED VALIDATION
    const saveBtn = document.getElementById('saveHistoryBtn');
    saveBtn.addEventListener('click', function(e) {
        e.preventDefault(); // Prevent default form submission
        saveHistoryItem(historyId, returnTo);
    });

    // Cancel button
    const cancelBtn = document.getElementById('cancelBtn');
    cancelBtn.addEventListener('click', function() {
        // Return to the specified tab without saving
        window.location.href = `user_profile.html?tab=${returnTo}`;
    });

    // Delete button
    const deleteBtn = document.getElementById('deleteBtn');
    deleteBtn.addEventListener('click', function() {
        deleteHistoryItem(historyId, returnTo);
    });

    // Initialize existing remove skill buttons
    document.querySelectorAll('.remove-skill').forEach(button => {
        button.addEventListener('click', function() {
            const skillTag = this.parentElement;
            skillTag.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                skillTag.remove();
            }, 300);
        });
    });
}

function validateField(field) {
    const fieldType = field.id;
    
    switch (fieldType) {
        case 'historyTitle':
            validateTitleField(field);
            break;
        case 'historyDate':
            validateDateField(field);
            break;
        case 'historyDescription':
            validateDescriptionField(field);
            break;
        case 'githubLink':
        case 'demoLink':
        case 'docLink':
            validateUrlField(field);
            break;
    }
}

function validateTitleField(field) {
    if (!field.value.trim()) return;
    
    if (field.value.trim().length < 3) {
        showFieldError(field, 'Title must be at least 3 characters long');
    } else if (field.value.trim().length > 100) {
        showFieldError(field, 'Title cannot exceed 100 characters');
    } else {
        clearFieldError(field);
    }
}

function validateDateField(field) {
    if (!field.value) return;
    
    const selectedDate = new Date(field.value);
    const today = new Date();
    const minDate = new Date('2000-01-01');
    
    if (selectedDate > today) {
        showFieldError(field, 'Date cannot be in the future');
    } else if (selectedDate < minDate) {
        showFieldError(field, 'Date cannot be before year 2000');
    } else {
        clearFieldError(field);
    }
}

function validateDescriptionField(field) {
    if (!field.value.trim()) return;
    
    if (field.value.trim().length < 20) {
        showFieldError(field, 'Description must be at least 20 characters long');
    } else if (field.value.length > 1000) {
        showFieldError(field, 'Description cannot exceed 1000 characters');
    } else {
        clearFieldError(field);
    }
}

function validateUrlField(field) {
    if (!field.value.trim()) {
        clearFieldError(field);
        return;
    }
    
    if (!isValidUrl(field.value.trim())) {
        showFieldError(field, 'Please enter a valid URL');
    } else {
        clearFieldError(field);
    }
}

function clearFieldError(field) {
    field.style.borderColor = '';
    field.style.boxShadow = '';
    
    const errorDiv = field.parentNode.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.style.display = 'none';
    }
}

function addNewSkill() {
    const skillInput = document.getElementById('historySkillInput');
    const skillValue = skillInput.value.trim();
    
    if (skillValue !== '') {
        const skillsContainer = document.querySelector('.skills-container');
        
        // Check if skill already exists
        const existingSkills = Array.from(skillsContainer.querySelectorAll('.skill-tag'));
        const isAlreadyAdded = existingSkills.some(skill =>
            skill.textContent.replace('×', '').trim().toLowerCase() === skillValue.toLowerCase()
        );

        if (!isAlreadyAdded) {
            addSkillToContainer(skillValue, skillsContainer);
            skillInput.value = '';
            
            // Clear any container errors
            const containerError = skillsContainer.querySelector('.container-error');
            if (containerError) {
                containerError.remove();
            }
            skillsContainer.classList.remove('error-highlight');
            skillsContainer.style.borderColor = '';
            
            // Success feedback
            const addSkillBtn = document.getElementById('addHistorySkillBtn');
            addSkillBtn.textContent = 'Added!';
            addSkillBtn.style.background = 'rgba(168, 230, 207, 0.3)';
            
            setTimeout(() => {
                addSkillBtn.textContent = 'Add';
                addSkillBtn.style.background = '';
            }, 1000);
        } else {
            // Skill already exists feedback
            showInputError(skillInput, 'Skill already added');
        }
    } else {
        const skillInput = document.getElementById('historySkillInput');
        showInputError(skillInput, 'Please enter a skill');
    }
}

function showInputError(input, message) {
    input.style.borderColor = 'rgba(255, 193, 7, 0.5)';
    input.style.animation = 'shake 0.5s ease-out';
    
    setTimeout(() => {
        input.style.borderColor = '';
        input.style.animation = '';
    }, 500);
    
    // Show temporary alert
    const originalText = input.placeholder;
    input.placeholder = message;
    setTimeout(() => {
        input.placeholder = originalText;
    }, 2000);
}

function addSkillToContainer(skill, container) {
    const newSkill = document.createElement('span');
    newSkill.className = 'skill-tag';
    newSkill.innerHTML = `${skill} <button class="remove-skill">×</button>`;
    
    const addSkillContainer = container.querySelector('.add-skill-container');
    container.insertBefore(newSkill, addSkillContainer);

    // Add remove functionality
    newSkill.querySelector('.remove-skill').addEventListener('click', function() {
        newSkill.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            newSkill.remove();
        }, 300);
    });

    // Add animation
    newSkill.style.animation = 'bounceIn 0.5s ease-out';
}

function updateCharacterCount() {
    const textarea = document.getElementById('historyDescription');
    const charCount = document.getElementById('descriptionChars');
    const count = textarea.value.length;
    
    charCount.textContent = count;
    
    if (count > 900) {
        charCount.style.color = '#ff6b6b';
    } else if (count > 700) {
        charCount.style.color = '#ffa726';
    } else {
        charCount.style.color = 'rgba(255, 255, 255, 0.6)';
    }
}

function collectFormData(historyId) {
    const skills = Array.from(document.querySelectorAll('.skill-tag'))
        .map(tag => tag.textContent.replace('×', '').trim())
        .filter(skill => skill !== '');

    // Get the current image - make sure we get the updated base64 data if image was changed
    const imagePreview = document.getElementById('historyImagePreview');
    const currentImage = imagePreview.src;

    return {
        id: historyId || Date.now().toString(), // Use provided ID or generate new one
        title: document.getElementById('historyTitle').value,
        date: document.getElementById('historyDate').value,
        description: document.getElementById('historyDescription').value,
        image: currentImage, // This will include base64 data if image was changed
        type: document.getElementById('historyType').value,
        skills: skills,
        links: {
            github: document.getElementById('githubLink').value,
            demo: document.getElementById('demoLink').value,
            documentation: document.getElementById('docLink').value
        },
        lastUpdated: new Date().toISOString()
    };
}

function saveHistoryItem(historyId, returnTo) {
    console.log('Attempting to save history item...');
    
    // Validate form before saving
    if (!validateForm()) {
        console.log('Form validation failed');
        const firstError = document.querySelector('.field-error, .container-error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }

    const formData = collectFormData(historyId);
    console.log('Form data collected:', formData);
    
    // Save to localStorage - use historyData as the main storage
    let allHistory = JSON.parse(localStorage.getItem('historyData') || '[]');
    
    // Find if history item already exists
    const existingIndex = allHistory.findIndex(item => item.id === historyId);
    
    if (existingIndex !== -1) {
        // Update existing item
        allHistory[existingIndex] = formData;
        console.log('Updated existing history item');
    } else {
        // Add new item
        allHistory.push(formData);
        console.log('Added new history item');
    }
    
    // Save to main storage (both pages use this)
    localStorage.setItem('historyData', JSON.stringify(allHistory));
    
    console.log('History item saved:', formData);
    
    // Show success message and redirect
    showSuccessMessage(returnTo);
}

function deleteHistoryItem(historyId, returnTo) {
    if (confirm('Are you sure you want to delete this history item? This action cannot be undone.')) {
        // Get all history items
        let allHistory = JSON.parse(localStorage.getItem('historyData') || '[]');
        
        // Remove the item
        allHistory = allHistory.filter(item => item.id !== historyId);
        
        // Save back to localStorage
        localStorage.setItem('historyData', JSON.stringify(allHistory));
        
        // Clear temporary storage
        localStorage.removeItem('currentHistoryEdit');
        
        console.log('History item deleted:', historyId);
        console.log('Remaining history items:', allHistory);
        
        // Show delete success and redirect
        const deleteBtn = document.getElementById('deleteBtn');
        deleteBtn.innerHTML = '<i class="fas fa-check"></i> Deleted!';
        deleteBtn.style.background = 'rgba(255, 107, 107, 0.3)';
        
        setTimeout(() => {
            window.location.href = `user_profile.html?tab=${returnTo}&deleted=true`;
        }, 1000);
    }
}

function showSuccessMessage(returnTo) {
    const saveBtn = document.getElementById('saveHistoryBtn');
    
    // Change button to show success
    saveBtn.innerHTML = '<i class="fas fa-check"></i> Saved Successfully!';
    saveBtn.style.background = 'rgba(168, 230, 207, 0.8)';
    
    // Redirect after delay
    setTimeout(() => {
        window.location.href = `user_profile.html?tab=${returnTo}&updated=true`;
    }, 1000);
}

// Add CSS for error styles
const errorStyles = document.createElement('style');
errorStyles.textContent = `
    .field-error {
        color: #ff6b6b !important;
        font-size: 12px;
        margin-top: 5px;
        animation: shake 0.5s ease-in-out;
        display: none;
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
    
    @keyframes bounceIn {
        0% { transform: scale(0.3); opacity: 0; }
        50% { transform: scale(1.05); }
        70% { transform: scale(0.9); }
        100% { transform: scale(1); opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.8); }
    }
    
    /* Make required fields more obvious */
    .form-group label.required::after {
        content: " *";
        color: #ff6b6b;
    }
`;
document.head.appendChild(errorStyles);

// Add required class to labels
document.addEventListener('DOMContentLoaded', function() {
    const requiredFields = document.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        const label = field.parentNode.querySelector('label');
        if (label) {
            label.classList.add('required');
        }
    });
});
