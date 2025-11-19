function autoFormatDate(input) {
    let value = input.value.replace(/\D/g, ''); // Remove non-digits

    if (value.length > 8) {
        value = value.substring(0, 8);
    }

    if (value.length >= 2) {
        value = value.substring(0, 2) + ' / ' + value.substring(2);
    }
    if (value.length >= 7) {
        value = value.substring(0, 7) + ' / ' + value.substring(7);
    }

    input.value = value;
}

// Validate date input
function validateDateInput(input) {
    const value = input.value.trim();

    if (!value) {
        input.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        return;
    }

    const date = parseDateInput(value);
    if (date) {
        input.style.borderColor = '#27ae60'; 
    } else {
        input.style.borderColor = '#ff6b6b'; 
    }
}

function parseDateInput(dateString) {
    if (!dateString) return null;
    const cleanDate = dateString.replace(/\s/g, '');
    const parts = cleanDate.split('/');

    if (parts.length !== 3) return null;

    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1; // Months are 0-indexed
    const year = parseInt(parts[2], 10);

    // Validate date
    const date = new Date(year, month, day);
    if (date.getDate() === day &&
        date.getMonth() === month &&
        date.getFullYear() === year) {
        return date;
    }

    return null;
}
document.addEventListener('DOMContentLoaded', function () {
    initializeImageUpload();
    setupFormValidation();
    initializeDateInput();
    initializeSkillsManagement();
});

function initializeDateInput() {
    const dateInput = document.getElementById('date');

    // Remove the date type and use text input for calendar
    dateInput.type = 'text';
    dateInput.removeAttribute('max');
    dateInput.removeAttribute('min');

    // Add calendar icon styling
    const dateGroup = dateInput.parentElement;
    dateGroup.style.position = 'relative';

    // Remove existing calendar icon if any
    const existingIcon = dateGroup.querySelector('.calendar-trigger');
    if (existingIcon) {
        existingIcon.remove();
    }

    // Add calendar trigger button
    const calendarTrigger = document.createElement('button');
    calendarTrigger.type = 'button';
    calendarTrigger.className = 'calendar-trigger';
    calendarTrigger.id = 'calendarTrigger';
    calendarTrigger.innerHTML = '📅';
    calendarTrigger.style.cssText = `
        position: absolute;
        right: 5px;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(255, 255, 255, 0.1);
        border: none;
        border-radius: 8px;
        padding: 8px 12px;
        cursor: pointer;
        color: white;
        font-size: 1.2rem;
        transition: all 0.3s ease;
    `;

    calendarTrigger.addEventListener('mouseenter', function () {
        this.style.background = 'rgba(255, 255, 255, 0.2)';
        this.style.transform = 'translateY(-50%) scale(1.1)';
    });

    calendarTrigger.addEventListener('mouseleave', function () {
        this.style.background = 'rgba(255, 255, 255, 0.1)';
        this.style.transform = 'translateY(-50%) scale(1)';
    });

    dateGroup.appendChild(calendarTrigger);
    dateInput.addEventListener('blur', function () {
        validateDateInput(this);
    });

    dateInput.addEventListener('input', function () {
        autoFormatDate(this);
    });
}
function initializeImageUpload() {
    const imageUploadBox = document.getElementById('imageUploadBox');
    const imageInput = document.getElementById('imageInput');
    const imagePreview = document.getElementById('imagePreview');

    imageUploadBox.addEventListener('click', function () {
        imageInput.click();
    });

    imageInput.addEventListener('change', function (e) {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                showNotification('Please select a valid image file (JPEG, PNG, GIF, etc.)', 'error');
                return;
            }

            if (file.size > 5 * 1024 * 1024) {
                showNotification('File size must be less than 5MB', 'error');
                return;
            }

            const reader = new FileReader();
            reader.onload = function (e) {
                imagePreview.innerHTML = `
                    <img src="${e.target.result}" alt="Preview">
                    <button class="remove-image-btn" onclick="removeImage()">Remove</button>
                `;
                imageUploadBox.style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    });
    imageUploadBox.addEventListener('dragover', function (e) {
        e.preventDefault();
        this.style.borderColor = '#4a90e2';
        this.style.background = 'rgba(74, 144, 226, 0.1)';
    });

    imageUploadBox.addEventListener('dragleave', function (e) {
        e.preventDefault();
        this.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        this.style.background = 'rgba(255, 255, 255, 0.05)';
    });

    imageUploadBox.addEventListener('drop', function (e) {
        e.preventDefault();
        this.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        this.style.background = 'rgba(255, 255, 255, 0.05)';

        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            imageInput.files = e.dataTransfer.files;
            const event = new Event('change');
            imageInput.dispatchEvent(event);
        }
    });
}

function initializeSkillsManagement() {
    const addSkillBtn = document.getElementById('addSkillBtn');
    const skillInput = document.getElementById('skillInput');
    const skillsContainer = document.querySelector('.skills-container');

    if (addSkillBtn && skillInput && skillsContainer) {
        addSkillBtn.addEventListener('click', addNewSkill);
        skillInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                addNewSkill();
            }
        });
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
}

function addNewSkill() {
    const skillInput = document.getElementById('skillInput');
    const skillValue = skillInput.value.trim();

    if (skillValue !== '') {
        const skillsContainer = document.querySelector('.skills-container');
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
            const addSkillBtn = document.getElementById('addSkillBtn');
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
        showInputError(skillInput, 'Please enter a skill');
    }
}

function addSkillToContainer(skill, container) {
    const newSkill = document.createElement('span');
    newSkill.className = 'skill-tag';
    newSkill.innerHTML = `${skill} <button class="remove-skill">×</button>`;

    const addSkillContainer = container.querySelector('.add-skill-container');
    container.insertBefore(newSkill, addSkillContainer);

    // Add remove functionality
    newSkill.querySelector('.remove-skill').addEventListener('click', function () {
        newSkill.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            newSkill.remove();
        }, 300);
    });

    // Add animation
    newSkill.style.animation = 'bounceIn 0.5s ease-out';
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

function removeImage() {
    const imageInput = document.getElementById('imageInput');
    const imagePreview = document.getElementById('imagePreview');
    const imageUploadBox = document.getElementById('imageUploadBox');

    imageInput.value = '';
    imagePreview.innerHTML = '';
    imageUploadBox.style.display = 'block';
}

function setupFormValidation() {
    const form = document.getElementById('portfolioForm');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Clear previous errors
        clearAllErrors();

        // Validate form
        if (!validateForm()) {
            const firstError = document.querySelector('.field-error, .container-error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Get form data
        const formData = collectFormData();

        // Save to localStorage
        saveHistoryItem(formData);

        showNotification('History item added successfully!', 'success');
        setTimeout(() => {
            location.href = 'user_profile.html?tab=experience&added=true';
        }, 2000);
    });

    // Add real-time validation - ONLY FOR FIELDS THAT EXIST ON ADD-HISTORY PAGE
    const titleInput = document.getElementById('place');
    const dateInput = document.getElementById('date');
    const descriptionInput = document.getElementById('description');
    const categoryInput = document.getElementById('category');

    // Only add event listeners if elements exist
    if (titleInput) titleInput.addEventListener('blur', function () { validateField(this); });
    if (dateInput) dateInput.addEventListener('blur', function () { validateField(this); });
    if (descriptionInput) descriptionInput.addEventListener('blur', function () { validateField(this); });
    if (categoryInput) categoryInput.addEventListener('change', function () { validateField(this); });

    // Real-time validation for required fields
    if (titleInput) titleInput.addEventListener('input', function () { clearFieldError(this); });
    if (dateInput) dateInput.addEventListener('input', function () { clearFieldError(this); });
    if (descriptionInput) descriptionInput.addEventListener('input', function () { clearFieldError(this); });
}

function validateForm() {
    let isValid = true;

    // Validate Place/Organization
    const place = document.getElementById('place');
    if (!place.value.trim()) {
        showFieldError(place, 'Place/Organization is required');
        isValid = false;
    } else if (place.value.trim().length < 3) {
        showFieldError(place, 'Place/Organization must be at least 3 characters long');
        isValid = false;
    } else if (place.value.trim().length > 100) {
        showFieldError(place, 'Place/Organization cannot exceed 100 characters');
        isValid = false;
    }

    // Validate Date
    const date = document.getElementById('date');
    if (!date.value) {
        showFieldError(date, 'Date is required');
        isValid = false;
    } else {
        // Validate date range
        const dateValue = new Date(date.value);
        const today = new Date();
        const minDate = new Date('2000-01-01');

        if (dateValue > today) {
            showFieldError(date, 'Date cannot be in the future');
            isValid = false;
        } else if (dateValue < minDate) {
            showFieldError(date, 'Date cannot be before year 2000');
            isValid = false;
        }
    }

    // Validate Description
    const description = document.getElementById('description');
    if (!description.value.trim()) {
        showFieldError(description, 'Description is required');
        isValid = false;
    } else if (description.value.trim().length < 20) {
        showFieldError(description, 'Description must be at least 20 characters long');
        isValid = false;
    } else if (description.value.length > 1000) {
        showFieldError(description, 'Description cannot exceed 1000 characters');
        isValid = false;
    }

    // Validate Category
    const category = document.getElementById('category');
    if (!category.value) {
        showFieldError(category, 'Please select a category');
        isValid = false;
    }

    // Validate Skills (only if skills container exists)
    const skillsContainer = document.querySelector('.skills-container');
    if (skillsContainer) {
        const skills = Array.from(skillsContainer.querySelectorAll('.skill-tag'));
        if (skills.length === 0) {
            showContainerError(skillsContainer, 'Please add at least one skill');
            isValid = false;
        }
    }

    // Validate URLs if provided (only if these elements exist)
    const githubLink = document.getElementById('githubLink');
    const demoLink = document.getElementById('demoLink');
    const docLink = document.getElementById('docLink');

    if (githubLink && githubLink.value.trim() && !isValidUrl(githubLink.value.trim())) {
        showFieldError(githubLink, 'Please enter a valid GitHub URL');
        isValid = false;
    }

    if (demoLink && demoLink.value.trim() && !isValidUrl(demoLink.value.trim())) {
        showFieldError(demoLink, 'Please enter a valid demo URL');
        isValid = false;
    }

    if (docLink && docLink.value.trim() && !isValidUrl(docLink.value.trim())) {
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

function validateField(field) {
    const fieldType = field.id;

    switch (fieldType) {
        case 'place':
            validateTitleField(field);
            break;
        case 'date':
            validateDateField(field);
            break;
        case 'description':
            validateDescriptionField(field);
            break;
        case 'category':
            validateCategoryField(field);
            break;
        case 'githubLink':
        case 'demoLink':
        case 'docLink':
            validateUrlField(field);
            break;
    }
}

function validateTitleField(field) {
    if (!field.value.trim()) {
        showFieldError(field, 'Place/Organization is required');
    } else if (field.value.trim().length < 3) {
        showFieldError(field, 'Place/Organization must be at least 3 characters long');
    } else if (field.value.trim().length > 100) {
        showFieldError(field, 'Place/Organization cannot exceed 100 characters');
    } else {
        clearFieldError(field);
    }
}

function validateDateField(field) {
    if (!field.value.trim()) {
        showFieldError(field, 'Date is required');
    } else {
        const dateValue = parseDateInput(field.value.trim());
        if (!dateValue) {
            showFieldError(field, 'Please enter a valid date (DD / MM / YYYY)');
        } else {
            const today = new Date();
            const minDate = new Date('2000-01-01');

            if (dateValue > today) {
                showFieldError(field, 'Date cannot be in the future');
            } else if (dateValue < minDate) {
                showFieldError(field, 'Date cannot be before year 2000');
            } else {
                clearFieldError(field);
            }
        }
    }
}

function validateDescriptionField(field) {
    if (!field.value.trim()) {
        showFieldError(field, 'Description is required');
    } else if (field.value.trim().length < 20) {
        showFieldError(field, 'Description must be at least 20 characters long');
    } else if (field.value.length > 1000) {
        showFieldError(field, 'Description cannot exceed 1000 characters');
    } else {
        clearFieldError(field);
    }
}

function validateCategoryField(field) {
    if (!field.value) {
        showFieldError(field, 'Please select a category');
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

function clearFieldError(field) {
    field.style.borderColor = '';
    field.style.boxShadow = '';

    const errorDiv = field.parentNode.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.style.display = 'none';
    }
}

function clearAllErrors() {
    // Clear border styles
    document.querySelectorAll('.form-input, .form-textarea, .form-select').forEach(field => {
        field.style.borderColor = '';
        field.style.boxShadow = '';
    });

    document.querySelectorAll('.field-error').forEach(error => {
        error.style.display = 'none';
    });
    document.querySelectorAll('.container-error').forEach(error => {
        error.remove();
    });
    document.querySelectorAll('.error-highlight').forEach(container => {
        container.classList.remove('error-highlight');
        container.style.borderColor = '';
    });
}

function collectFormData() {
    const imagePreview = document.getElementById('imagePreview');
    const imageSrc = imagePreview.querySelector('img') ? imagePreview.querySelector('img').src : '../images/portofolio1.jpg';

    // Generate unique ID
    const historyId = 'history_' + Date.now();

    // Get skills from skill tags (only if they exist)
    let skills = [];
    const skillTags = document.querySelectorAll('.skill-tag');
    if (skillTags.length > 0) {
        skills = Array.from(skillTags)
            .map(tag => tag.textContent.replace('×', '').trim())
            .filter(skill => skill !== '');
    }

    // Get links (only if they exist)
    const links = {};
    const githubLink = document.getElementById('githubLink');
    const demoLink = document.getElementById('demoLink');
    const docLink = document.getElementById('docLink');

    if (githubLink) links.github = githubLink.value.trim();
    if (demoLink) links.demo = demoLink.value.trim();
    if (docLink) links.documentation = docLink.value.trim();

    return {
        id: historyId,
        title: document.getElementById('place').value.trim(),
        date: document.getElementById('date').value,
        description: document.getElementById('description').value.trim(),
        image: imageSrc,
        type: document.getElementById('category').value,
        skills: skills,
        links: links,
        lastUpdated: new Date().toISOString()
    };
}

function saveHistoryItem(item) {
    console.log('Saving history item:', item);

    // Get existing history items from localStorage
    let historyItems = JSON.parse(localStorage.getItem('historyData')) || [];

    // Add new item to the beginning
    historyItems.unshift(item);

    // Save back to localStorage
    localStorage.setItem('historyData', JSON.stringify(historyItems));

    console.log('History items after save:', historyItems);
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;

    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 15px;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Add CSS for error styles and animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification button {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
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
    
    /* Date input styling - exactly like other forms */
    input[type="date"] {
        background: rgba(255, 255, 255, 0.1);
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-radius: 10px;
        color: white;
        padding: 15px;
        width: 100%;
        font-size: 16px;
        backdrop-filter: blur(10px);
        position: relative;
    }
    
    input[type="date"]:focus {
        border-color: #4a90e2;
        box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.3);
        outline: none;
    }
    
    input[type="date"]:invalid {
        border-color: #ff6b6b;
    }
    
    /* Calendar icon styling */
    .form-group:has(input[type="date"]) {
        position: relative;
    }
    
    .form-group:has(input[type="date"])::after {
        content: "📅";
        position: absolute;
        right: 15px;
        top: 50%;
        transform: translateY(-50%);
        pointer-events: none;
        font-size: 1.2rem;
        z-index: 2;
    }
    
    /* Hide default calendar picker and use custom styling */
    input[type="date"]::-webkit-calendar-picker-indicator {
        background: transparent;
        bottom: 0;
        color: transparent;
        cursor: pointer;
        height: auto;
        left: 0;
        position: absolute;
        right: 0;
        top: 0;
        width: auto;
        opacity: 0;
        z-index: 1;
    }
`;
document.head.appendChild(style);

// Add required class to labels and set up form
document.addEventListener('DOMContentLoaded', function () {
    const requiredFields = document.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        const label = field.parentNode.querySelector('label');
        if (label) {
            label.classList.add('required');
        }
    });
});