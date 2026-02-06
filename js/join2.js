
document.addEventListener("DOMContentLoaded", () => {
    const joinForm = document.querySelector('#joineventform');
    const cancelBtn = document.querySelector('#cancel-join');

    // Get event ID from URL to know which event we're joining
    //const urlParams = new URLSearchParams(window.location.search);
    //const eventId = urlParams.get('eventId');
/*
    if (!eventId) {
        alert('No event specified. Returning to home.');
        window.location.href = '../index.php';
        return;
    }
*/

    /*
    function loadEventData(eventId) {
        // Get events from localStorage
        const events = JSON.parse(localStorage.getItem('events')) || [];
        const event = events.find(ev => ev.id == eventId);

        if (!event) {
            alert('Event not found. Returning to home.');
            window.location.href = '../index.php';
            return;
        }

        // Update page title with event name
        document.querySelector('#joinevent h1').textContent = `Join ${event.name}`;

        // get roles checkboxes
        populateRolesCheckboxes(event.roles || []);          // 2nd function
    }
*/
    /*
    function populateRolesCheckboxes(roles) {
        const rolesContainer = document.querySelector('#AvailableRoles');

        // Clear existing content except the main label
        const mainLabel = rolesContainer.querySelector('label');
        rolesContainer.innerHTML = '';
        rolesContainer.appendChild(mainLabel);

        // in case user didnt provide roles (even if he must do it but just in caes hii heeee )


        if (!roles || roles.length === 0) {
            const noRoles = document.createElement('p');
            noRoles.textContent = 'No roles available for this event';
            noRoles.style.color = '#666';
            rolesContainer.appendChild(noRoles);
            return;
        }

        // Create checkboxes for each role
        roles.forEach(role => {
            const checkboxContainer = document.createElement('div');
            checkboxContainer.className = 'role-checkbox';

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.name = 'selectedRoles';
            const roleId = role.id || crypto.randomUUID();
            checkbox.value = role.id; // Using role ID as value
            checkbox.id = `role-${role.id}`;

            const checkboxLabel = document.createElement('label');
            checkboxLabel.htmlFor = `role-${role.id}`;
            checkboxLabel.innerHTML = `
            <strong>${role.name}</strong> - ${role.type}
        `;

            checkboxContainer.appendChild(checkbox);
            checkboxContainer.appendChild(checkboxLabel);
            rolesContainer.appendChild(checkboxContainer);
        });
    }

*/
/*
    function checkInput(eventId) {
        // Get form data
        const formData = {
            eventId: eventId,
            experience: document.querySelector('#experience').value.trim(),
            motivation: document.querySelector('#motivation').value.trim(),
            selectedRoles: getSelectedRoles(),                                             // 4th function
            meetingAvailability: document.querySelector('input[name="meeting"]:checked')?.value || '',
            additionalComments: document.querySelector('#comment').value.trim(),
        };

        const small = document.querySelector("small");
        small.innerText = ""; // Clear previous errors


        // HELPFUL FUNCTIONS
        function setErrorFor(input, message) {
            small.innerText += message + "\n";
            input.classList.add("error");
        }

        function setSuccessFor(input) {
            input.classList.add("success");
        }


        let hasErrors = false;   // error tracker
        const inputs = {
            experience: document.querySelector('#experience'),
            motivation: document.querySelector('#motivation'),
            roles: document.querySelector('#AvailableRoles'),
            meeting: document.querySelector('#attendance')
        };


        // Validate experience
        if (!formData.experience) {
            setErrorFor(inputs.experience, "You need to describe your previous experiences");
            hasErrors = true;
        } else if (formData.experience.length < 10) {
            setErrorFor(inputs.experience, "Please provide more details about your experiences (at least 10 characters)");
            hasErrors = true;
        } else {
            setSuccessFor(inputs.experience);
        }


        // Validate motivation
        if (!formData.motivation) {
            setErrorFor(inputs.motivation, "You need to explain your motivation for joining");
            hasErrors = true;
        } else if (formData.motivation.length < 10) {
            setErrorFor(inputs.motivation, "Please provide more details about your motivation (at least 10 characters)");
            hasErrors = true;
        } else {
            setSuccessFor(inputs.motivation);
        }


        // Validate role selection
        if (formData.selectedRoles.length === 0) {
            setErrorFor(inputs.roles, "You need to select at least one role");
            hasErrors = true;
        } else {
            setSuccessFor(inputs.roles);
        }



        // Validate meeting availability
        if (!formData.meetingAvailability) {
            setErrorFor(inputs.meeting, "You need to indicate your meeting availability");
            hasErrors = true;
        } else {
            setSuccessFor(inputs.meeting);
        }


        // comments are optional

        if (hasErrors) {
            return;
        }

        // Save application to localStorage
        saveApplication(formData);                       // 6th function

        alert('Your application has been submitted successfully!');
        joinForm.reset();
        clearValidationClasses();          // 5th function
        window.location.href = `../html/details.html?eventId=${eventId}`;


    }
*/
/*
    function getSelectedRoles() {
        const selectedCheckboxes = document.querySelectorAll('input[name="selectedRoles"]:checked');
        const selectedRoles = Array.from(selectedCheckboxes).map(checkbox => {
            // Find the role name from the label text
            const roleName = checkbox.nextElementSibling.querySelector('strong').textContent;
            const roleType = checkbox.nextElementSibling.textContent.split(' - ')[1].split('\n')[0];

            return {
                roleId: checkbox.value,
                roleName: roleName,
                roleType: roleType
            };
        });
        return selectedRoles;
    }
*/
    function clearValidationClasses() {
        const allInputs = document.querySelectorAll("input, textarea, #AvailableRoles, #attendance");
        allInputs.forEach(input => {
            input.classList.remove("error", "success");
        });
    }

/*
    function saveApplication(applicationData) {
        // Get existing applications or initialize empty array
        let existingApplications = JSON.parse(localStorage.getItem('eventApplications')) || [];

        // Add new application
        existingApplications.push(applicationData);

        // Save back to localStorage
        localStorage.setItem('eventApplications', JSON.stringify(existingApplications));

        console.log('Application saved:', applicationData);
    }


    loadEventData(eventId);     // 1st function
*/

    // Cancel button
    /*
    cancelBtn.addEventListener("click", () => {
        if (confirm("Are you sure you want to cancel? All entered data will be lost.")) {
            joinForm.reset();
            // Redirect back to event details page

            //window.location.href = `../html/details.html?eventId=${eventId}`;
            window.history.back();
            
        }
    });
    */

    // Cancel button
cancelBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to cancel? All entered data will be lost.")) {
        joinForm.reset();
        clearValidationClasses();
        
        // Get event ID from URL
        const urlParams = new URLSearchParams(window.location.search);
        const eventId = urlParams.get('event_id');
        
        // Always redirect to details page when canceling
        window.location.href = `/Monovent/eventdetails.php?event_id=${eventId}`;
    }
});

/*
    // Form submission
    joinForm.addEventListener("submit", (e) => {
        e.preventDefault();
        checkInput(eventId);    //3rd function
    });
*/
});
