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
        nameInput.name = `roles[${newRole.id}][name]`;
        nameInput.value = name;
        nameInput.className = 'role-hidden';
        nameInput.dataset.roleId = newRole.id;

        const descInput = document.createElement('input');
        descInput.type = 'hidden';
        descInput.name = `roles[${newRole.id}][description]`;
        descInput.value = description;
        descInput.className = 'role-hidden';
        descInput.dataset.roleId = newRole.id;



        const typeInput = document.createElement('input');
        typeInput.type = 'hidden';
        typeInput.name = `roles[${newRole.id}][role-type]`;
        typeInput.value = selectedType.value;
        typeInput.className = 'role-hidden';
        typeInput.dataset.roleId = newRole.id;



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

            /*
            const hiddenInputs = document.querySelectorAll('.role-hidden');
            if (hiddenInputs.length >= 3) {
                // Remove the last 3 (most recently added)
                
                for (let i = 0; i < 3; i++) {
                    hiddenInputs[hiddenInputs.length - 1 - i].remove();
                }
            }
                */

            const hiddenInputs = document.querySelectorAll(
                `.role-hidden[data-role-id="${id}"]`
            );
            hiddenInputs.forEach(input => input.remove());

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
            window.location.href = "/Monovent/index.php#exploreevent";
        }
    });

});