// details.js
document.addEventListener('DOMContentLoaded', () => {
    // Get event ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = urlParams.get('eventId');

    if (!eventId) {
        showError('No event specified');
        return;
    }

    // Find event in storage
    const events = JSON.parse(localStorage.getItem('events')) || [];
    const event = events.find(ev => ev.id == eventId);

    if (!event) {
        showError('Event not found');
        return;
    }

    // Display event data
    displayEventDetails(event);

    document.querySelector('#join').href = `/Monovent/html/join.html?eventId=${eventId}`;


function showError(message) {
    document.body.innerHTML = `<h1>${message}</h1><a href="/Monovent/html/index.html">Return to Home</a>`;
}

function displayEventDetails(event) {
    createEventHeader(event);
    createRolesSection(event);
    createContactInfo(event);
}

function createEventHeader(event) {
    const eventContent = document.querySelector('#event-content');

    // Create title div and h1
    const titleDiv = document.createElement('div');
    titleDiv.id = 'event-title';

    const h1 = document.createElement('h1');
    h1.textContent = event.name;
    titleDiv.appendChild(h1);

    // Create image
    const image = document.createElement('img');
    image.className = 'eventimage';
    image.id = 'event-image';

    if (event.eventImage && event.eventImage.startsWith('data:image')) {
        image.src = event.eventImage; // Use the uploaded image
    } else {
        image.src = '/Monovent/img/page1/bag.png'; // Default image
    }
    image.alt = 'Event Image';


    // If we have base64 image, use it
   // if (event.eventImage && event.eventImage.startsWith('data:image')) {
     //   img.src = event.eventImage;
    //}

    // Create description
    const description = document.createElement('p');
    description.id = 'event-description';
    description.textContent = event.description;

    // Create meta info container
    const metaDiv = document.createElement('div');
    metaDiv.id = 'event-meta';

    // Create date, time, location elements
    const dateP = document.createElement('p');
    const dateSpan = document.createElement('span');
    dateSpan.id = 'event-date';
    dateSpan.textContent = `Date: ${event.date}`;
    dateP.appendChild(dateSpan);

    const timeP = document.createElement('p');
    const timeSpan = document.createElement('span');
    timeSpan.id = 'event-time';
    timeSpan.textContent = `Time: ${event.time}`;
    timeP.appendChild(timeSpan);

    const locationP = document.createElement('p');
    locationP.textContent='location: ';
    const locationSpan = document.createElement('span');
    locationSpan.id = 'event-location';
    locationSpan.innerHTML = `<a href="${event.location}" target="_blank">${event.location}</a>`;
    locationP.appendChild(locationSpan);

    // Append everything to meta div
    metaDiv.appendChild(dateP);
    metaDiv.appendChild(timeP);
    metaDiv.appendChild(locationP);

    // Clear existing content and append new elements
    eventContent.innerHTML = '';
    eventContent.appendChild(titleDiv);
    eventContent.appendChild(image);
    eventContent.appendChild(description);
    eventContent.appendChild(metaDiv);
}

function createRolesSection(event) {
    const rolesContainer = document.querySelector('#roles-container');
    rolesContainer.innerHTML = ''; // Clear existing content

    if (!event.roles || event.roles.length === 0) {
        const noRoles = document.createElement('p');
        noRoles.textContent = 'No roles specified for this event';
        rolesContainer.appendChild(noRoles);
        return;
    }

    // Create role cards for each role
    event.roles.forEach(role => {
        const roleCard = document.createElement('div');
        roleCard.className = 'role-card';

        roleCard.innerHTML = `
            <h3>${role.name}</h3>
            <p>${role.description}</p>
            <p><strong>Type:</strong> ${role.type}</p>
        `;

        rolesContainer.appendChild(roleCard);
    });
}

function createContactInfo(event) {
    const infoDiv = document.querySelector('#info');

    //const h2 = infoDiv.querySelector('h2');
    infoDiv.innerHTML = '';
    //infoDiv.appendChild(h2);

    // Create email
    const emailP = document.createElement('p');
    emailP.innerHTML = '<span class="icon">📧</span> ';
    const emailSpan = document.createElement('span');
    emailSpan.id = 'contact-email';
    emailSpan.textContent = event.email;
    emailP.appendChild(emailSpan);

    // Create phone
    const phoneP = document.createElement('p');
    phoneP.innerHTML = '<span class="icon">📞</span> ';
    const phoneSpan = document.createElement('span');
    phoneSpan.id = 'contact-phone';
    phoneSpan.textContent = event.phone;
    phoneP.appendChild(phoneSpan);

    // Create LinkedIn if provided
    if (event.linkedin) {
        const linkedinP = document.createElement('p');
        linkedinP.innerHTML = '<span class="icon">💼</span> ';
        const linkedinLink = document.createElement('a');
        linkedinLink.id = 'contact-linkedin';
        linkedinLink.href = event.linkedin;
        linkedinLink.target = '_blank';
        linkedinLink.textContent = 'LinkedIn Profile';
        linkedinP.appendChild(linkedinLink);
        infoDiv.appendChild(linkedinP);
    }

    // Create Instagram if provided
    if (event.instagram) {
        const instagramP = document.createElement('p');
        instagramP.innerHTML = '<span class="icon">📷</span> ';
        const instagramLink = document.createElement('a');
        instagramLink.id = 'contact-instagram';
        instagramLink.href = event.instagram;
        instagramLink.target = '_blank';
        instagramLink.textContent = 'Instagram Profile';
        instagramP.appendChild(instagramLink);
        infoDiv.appendChild(instagramP);
    }


    const joinButton = document.querySelector('#join');
    if (joinButton) {
        joinButton.href = `../html/join.html?eventId=${event.id}`;
    }

    // Append email and phone
    infoDiv.appendChild(emailP);
    infoDiv.appendChild(phoneP);
}

});