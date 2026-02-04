document.addEventListener("DOMContentLoaded", () => {
    const eventList = document.querySelector('.eventlist'); // we gonna create a new chiled and add it 

    // Get all events from localStorage
    let events = JSON.parse(localStorage.getItem('events')) || [];   // if no event are stored it defaults to empty array

    // Display all events
    events.forEach(eventData => {
        createEventCard(eventData, eventList);
    });
});

function createEventCard(eventData, container) {
    const card = document.createElement('div');
    card.classList.add('eventcard');                      // <div class="eventcard"> </div>

    let imageSrc = '/Monovent/img/page1/bag.png'; // default image
    if (eventData.eventImage && eventData.eventImage.startsWith('data:image')) {
        imageSrc = eventData.eventImage; // Use the actual uploaded image
    }

    card.innerHTML = `
            <img src="${imageSrc}" alt="Event Image">
        <h3>${eventData.name}</h3>
        <h3>${eventData.date} | ${eventData.time}</h3>
        <a href="/Monovent/html/details.html?eventId=${eventData.id}" class="details-btn">View Details</a>
    `;

    container.appendChild(card);


}