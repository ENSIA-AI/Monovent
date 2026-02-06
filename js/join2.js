
document.addEventListener("DOMContentLoaded", () => {
    const joinForm = document.querySelector('#joineventform');
    const cancelBtn = document.querySelector('#cancel-join');

    function clearValidationClasses() {
        const allInputs = document.querySelectorAll("input, textarea, #AvailableRoles, #attendance");
        allInputs.forEach(input => {
            input.classList.remove("error", "success");
        });
    }

    // Cancel button
cancelBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to cancel? All entered data will be lost.")) {
        joinForm.reset();
        clearValidationClasses();
 
        const urlParams = new URLSearchParams(window.location.search);
        const eventId = urlParams.get('event_id');
        
        window.location.href = `/Monovent/eventdetails.php?event_id=${eventId}`;
    }
});


});
