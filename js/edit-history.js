// edit.js
document.addEventListener("DOMContentLoaded", () => {

    const rolePopup = document.querySelector('#addrole-popup');
    const addRoleBtn = document.querySelector('#addrole-btn');
    const cancelRoleBtn = document.querySelector('#cancelrole');
    const saveRoleBtn = document.querySelector('#saverole');
    const roleNameInput = document.querySelector('#rolename');
    const roleDescriptionInput = document.querySelector("#roledescription");
    const roleList = document.querySelector('#addrole');
    const eventForm = document.querySelector('#addeventform');

    let addedRoles = [];

    const urlParams = new URLSearchParams(window.location.search);
    const eventId = urlParams.get("id");

    // ================= LOAD EVENTS =================
    const events = JSON.parse(localStorage.getItem("events")) || []; // History
    const joinedEvents = JSON.parse(localStorage.getItem("joinedEvents")) || []; // Portfolio

    let currentEvent = events.find(e => e.id == eventId);
    let isPortfolio = false;

    if (!currentEvent) {
        // تحقق إذا الحدث موجود في Portfolio
        currentEvent = joinedEvents.find(e => e.id == eventId);
        if (currentEvent) {
            isPortfolio = true;
        } else {
            alert("Event not found");
            window.location.href = "../html/index.html";
            return;
        }
    }

    // Fill form
    document.querySelector('#Eventname').value = currentEvent.name;
    document.querySelector('#Eventdiscription').value = currentEvent.description;
    document.querySelector('#Eventtime').value = currentEvent.time || "";
    document.querySelector('#Eventdate').value = currentEvent.date || "";
    document.querySelector('#Eventlocation').value = currentEvent.location || "";
    document.querySelector('#email').value = currentEvent.email || "";
    document.querySelector('#phone').value = currentEvent.phone || "";
    document.querySelector('#linkedin').value = currentEvent.linkedin || "";
    document.querySelector('#Instagram').value = currentEvent.instagram || "";

    addedRoles = currentEvent.roles || [];

    addedRoles.forEach(role => {
        const card = document.createElement("div");
        card.className = "role-card";
        card.dataset.id = role.id;
        card.innerHTML = `<p>${role.name}</p><button class="remove-role">x</button>`;
        roleList.appendChild(card);
    });

    // ================= PORTFOLIO CHECK =================
    if (isPortfolio) {
        // منع أي تعديل على Portfolio
        document.querySelectorAll("#addeventform input, #addeventform textarea, #addeventform select").forEach(el => el.disabled = true);
        addRoleBtn.style.display = "none";
        saveRoleBtn.style.display = "none";
        eventForm.querySelector("button[type=submit]").style.display = "none";
        return;
    }

    // ================= ROLE POPUP =================
    addRoleBtn.addEventListener("click", () => {
        rolePopup.style.display = "flex";
    });

    cancelRoleBtn.addEventListener("click", () => {
        rolePopup.style.display = "none";
    });

    saveRoleBtn.addEventListener("click", () => {
        const name = roleNameInput.value.trim();
        const description = roleDescriptionInput.value.trim();
        const type = document.querySelector("input[name='role-type']:checked");

        if (!name || !description || !type) {
            alert("Please fill all role fields");
            return;
        }

        const role = {
            id: Date.now(),
            name,
            description,
            type: type.value
        };

        addedRoles.push(role);

        const card = document.createElement("div");
        card.className = "role-card";
        card.dataset.id = role.id;
        card.innerHTML = `<p>${name}</p><button class="remove-role">x</button>`;
        roleList.appendChild(card);

        rolePopup.style.display = "none";
        roleNameInput.value = "";
        roleDescriptionInput.value = "";
        document.querySelectorAll("input[name='role-type']").forEach(i => i.checked = false);
    });

    // Remove role
    roleList.addEventListener("click", (e) => {
        if (e.target.classList.contains("remove-role")) {
            const card = e.target.parentElement;
            const id = Number(card.dataset.id);
            addedRoles = addedRoles.filter(r => r.id !== id);
            card.remove();
        }
    });

    // ================= FORM SUBMIT =================
    eventForm.addEventListener("submit", (e) => {
        e.preventDefault();

        let hasError = false;

        const name = document.querySelector('#Eventname');
        const desc = document.querySelector('#Eventdiscription');
        const date = document.querySelector('#Eventdate');
        const time = document.querySelector('#Eventtime');
        const location = document.querySelector('#Eventlocation');
        const image = document.querySelector('#eventimage');
        const email = document.querySelector('#email');
        const phone = document.querySelector('#phone');

        const today = new Date().toISOString().split("T")[0];

        function error(input, msg) {
            input.classList.add("error");
            alert(msg);
            hasError = true;
        }

        if (!name.value || name.value.length < 3) error(name, "Invalid event name");
        if (!desc.value || desc.value.length < 10) error(desc, "Description too short");
        if (!date.value || date.value < today) error(date, "Invalid date");
        if (!time.value) error(time, "Time required");
        if (!location.value) error(location, "Location required");
        if (!image.files.length && !currentEvent.eventImage) error(image, "Image required");
        if (!email.value.includes("@")) error(email, "Invalid email");
        if (!phone.value.match(/^0[5-7][0-9]{8}$/)) error(phone, "Invalid phone number");
        if (addedRoles.length === 0) error(roleList, "Add at least one role");

        if (hasError) return;

        // UPDATE EVENT (History only)
        const updatedEvent = {
            id: currentEvent.id,
            name: name.value,
            description: desc.value,
            date: date.value,
            time: time.value,
            location: location.value,
            image: image.files[0]
                ? URL.createObjectURL(image.files[0])
                : currentEvent.image,
            roles: addedRoles,
            email: email.value,
            phone: phone.value,
            linkedin: document.querySelector('#linkedin').value,
            instagram: document.querySelector('#Instagram').value
        };

        const updatedEvents = events.map(ev =>
            ev.id === currentEvent.id ? updatedEvent : ev
        );

        localStorage.setItem("events", JSON.stringify(updatedEvents));

        alert("Event updated successfully!");
        window.location.href = "../html/index.html";
    });
});
