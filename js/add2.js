document.addEventListener("DOMContentLoaded", () => {
    const rolePopup = document.querySelector('#addrole-popup');
    const addRoleBtn = document.querySelector('#addrole-btn');
    const cancelRoleBtn = document.querySelector('#cancelrole');
    const saveRoleBtn = document.querySelector('#saverole');
    const roleNameInput = document.querySelector('#rolename');
    const roleDescriptionInput = document.querySelector("#roledescription");
    const roleList = document.querySelector('#addrole');


    const eventForm = document.querySelector('#addeventform');
    const cancelFormBtn = document.querySelector('#cancel-main');

    // Storing roles
    let addedRoles = [];

    // Role popup handlers
    addRoleBtn.addEventListener("click", () => {
        rolePopup.style.display = "flex";
    });

    cancelRoleBtn.addEventListener("click", () => {
        rolePopup.style.display = "none";
    });

    // Save a role
    saveRoleBtn.addEventListener("click", () => {
        const name = roleNameInput.value.trim();
        const description = roleDescriptionInput.value.trim();
        const selectedType = document.querySelector("input[name='role-type']:checked");

        if (!name || !description || !selectedType) {
            alert("Please complete all the form");
            return;
        }

        const newRole = {
            id: Date.now(),    // EACH NEW ROLE HAS UNIQUE ID
            name,
            description,
            type: selectedType.value
        };

        addedRoles.push(newRole);              // added new roles to an array related to the event


        const form = document.getElementById('addeventform');

        const nameInput = document.createElement('input');
        nameInput.type = 'hidden';
        nameInput.name = 'roles[][name]';
        nameInput.value = name;
        nameInput.className = 'role-hidden';

        const descInput = document.createElement('input');
        descInput.type = 'hidden';
        descInput.name = 'roles[][description]';
        descInput.value = description;
        descInput.className = 'role-hidden';

        const typeInput = document.createElement('input');
        typeInput.type = 'hidden';
        typeInput.name = 'roles[][type]';
        typeInput.value = selectedType.value;
        typeInput.className = 'role-hidden';
…
        form.appendChild(nameInput);
        form.appendChild(descInput);
        form.appendChild(typeInput);



        // Create role card
        const card = document.createElement("div");
        card.classList.add("role-card");
        card.setAttribute("data-id", newRole.id);
        card.innerHTML = `<p>${name}</p>
        <button class="remove-role" >x</button>`;
        roleList.appendChild(card);

        // Reset and close popup
        rolePopup.style.display = "none";
        roleNameInput.value = "";
        roleDescriptionInput.value = "";
        document.querySelectorAll("input[name='role-type']").forEach(input => input.checked = false);
    });

    // Delete a role-card
    roleList.addEventListener("click", (e) => {
        if (e.target.classList.contains("remove-role")) {
            const card = e.target.parentElement;
            const id = Number(card.dataset.id);
            card.remove();
            // if two roles have the same name , they gonna be removed by id
            addedRoles = addedRoles.filter(role => role.id !== id);


            const hiddenInputs = document.querySelectorAll('.role-hidden');
            if (hiddenInputs.length >= 3) {
                // Remove the last 3 (most recently added)
                for (let i = 0; i < 3; i++) {
                    hiddenInputs[hiddenInputs.length - 1 - i].remove();
                }
            }
        }
    });


    // remove the green and red colors after submission 
    function clearValidationClasses() {
        const allInputs = eventForm.querySelectorAll("input, textarea, select, #addrole");
        allInputs.forEach(input => {
            input.classList.remove("error", "success");
        });
    }

    // Cancel the entire form
    cancelFormBtn.addEventListener("click", () => {
        if (confirm("Are you sure you want to cancel? All changes will be lost.")) {
            eventForm.reset();
            const existingRoles = roleList.querySelectorAll(".role-card");
            existingRoles.forEach(card => card.remove());
            clearValidationClasses();
            addedRoles = [];
            window.location.href = "../index.php";
        }
    });
    /*
        // Submit the form
        eventForm.addEventListener("submit", (e) => {
            // e.preventDefault();
            checkInputs();
        });
    
    
    
    
        function checkInputs() {
            // Get existing events array to display th event in the home page
            // let existingEvents = JSON.parse(localStorage.getItem('events')) || [];
    
    
            // image file
            const imageFile = document.querySelector('#eventimage').files[0];
    
            if (imageFile) {
                const reader = new FileReader();
                reader.onload = function (e) {
                    // Continue with form submission after image is loaded
                    completeFormSubmission(e.target.result);
                };
                reader.readAsDataURL(imageFile);
            } else {
                // No image selected, continue without image
                completeFormSubmission(null);
            }
    
    
            function completeFormSubmission(imageData) {
                // Collect form data
                let eventData = {
                    id: Date.now(), // Unique ID for each event
                    name: document.querySelector('#Eventname').value.trim(),
                    description: document.querySelector('#Eventdiscription').value.trim(),
                    time: document.querySelector('#Eventtime').value,
                    date: document.querySelector('#Eventdate').value,
                    location: document.querySelector('#Eventlocation').value,
                    eventImage: imageData, // we are storing the ectual image here
                    roles: [...addedRoles],
                    email: document.querySelector('#email').value.trim(),
                    phone: document.querySelector('#phone').value.trim(),
                    linkedin: document.querySelector('#linkedin').value.trim(),
                    instagram: document.querySelector('#Instagram').value.trim()
                };
    
                const small = document.querySelector("small");
                small.innerText = ""; // Clear previous errors
    
    
    
                // Validation functions
                function isEmail(Email) {
                    return /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/.test(Email);
                }
    
                function isPhone_Number(Phone_Number) {
                    return /^([0]{1}[5-7]{1}[0-9]{8})$/.test(Phone_Number);
                }
    
                function setErrorFor(input, message) {
                    small.innerText += message + "\n";
                    input.classList.add("error");
                }
    
                function setSuccessFor(input) {
                    input.classList.add("success");
                }
    
                // Validation checks
                let hasErrors = false;
                const inputs = {
                    name: document.querySelector('#Eventname'),
                    description: document.querySelector('#Eventdiscription'),
                    time: document.querySelector('#Eventtime'),
                    date: document.querySelector('#Eventdate'),
                    location: document.querySelector('#Eventlocation'),
                    image: document.querySelector('#eventimage'),
                    email: document.querySelector('#email'),
                    phone: document.querySelector('#phone'),
                    roles: document.querySelector("#addrole")
                };
                // instagram and linkedIn are not required 
    
                if (!eventData.name) {
                    setErrorFor(inputs.name, "You need to add event name");
                    hasErrors = true;
                } else {
                    setSuccessFor(inputs.name);
                }
    
                if (!eventData.description) {
                    setErrorFor(inputs.description, "You need to add description");
                    hasErrors = true;
                } else {
                    setSuccessFor(inputs.description);
                }
    
                if (!eventData.time) {
                    setErrorFor(inputs.time, "You need to set time");
                    hasErrors = true;
                } else {
                    setSuccessFor(inputs.time);
                }
    
                if (!eventData.date) {
                    setErrorFor(inputs.date, "You need to set date");
                    hasErrors = true;
                } else  {
                    const today = new Date();
                    const eventDate = new Date(eventData.date);
                    if (today > eventDate){
                    setErrorFor(inputs.date, "You cannot set date in the past");
                    hasErrors = true;
                } else {
                    setSuccessFor(inputs.date);
                }}
    
                if (!eventData.location) {
                    setErrorFor(inputs.location, "You need to add location");
                    hasErrors = true;
                } else {
                    setSuccessFor(inputs.location);
                }
    
                if (!eventData.eventImage) {
                    setErrorFor(inputs.image, "You need to upload an image");
                    hasErrors = true;
                } else {
                    setSuccessFor(inputs.image);
                }
    
                if (!eventData.email) {
                    setErrorFor(inputs.email, "You need to add your email");
                    hasErrors = true;
                } else if (!isEmail(eventData.email)) {
                    setErrorFor(inputs.email, "Email is not valid");
                    hasErrors = true;
                } else {
                    setSuccessFor(inputs.email);
                }
    
                if (!eventData.phone) {
                    setErrorFor(inputs.phone, "You need to add your phone number");
                    hasErrors = true;
                } else if (!isPhone_Number(eventData.phone)) {
                    setErrorFor(inputs.phone, "Phone number is not valid");
                    hasErrors = true;
                } else {
                    setSuccessFor(inputs.phone);
                }
    
                if (eventData.roles.length === 0) {   // empty arrays are truthy
                    setErrorFor(inputs.roles, "You need to add at least one role");
                    hasErrors = true;
                } else {
                    setSuccessFor(inputs.roles);
                }
    
                if (hasErrors) {
                    return;
                }
    
                // Add new event to existing events
                //existingEvents.push(eventData);
    
                // Save to localStorage
                //localStorage.setItem('events', JSON.stringify(existingEvents));
    
                console.log("Event submitted:", eventData);
                alert("Event has been added successfully!");
    
                // Reset form
                eventForm.reset();
                const existingRoles = roleList.querySelectorAll(".role-card");
                existingRoles.forEach(card => card.remove());
                addedRoles = [];
                clearValidationClasses();
    
                // Redirect to home page
                window.location.href = "../index.php";
            };
        };
    
    */
});