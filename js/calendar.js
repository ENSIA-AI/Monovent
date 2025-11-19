document.addEventListener('DOMContentLoaded', function() {
    const calendarModal = document.getElementById('calendarModal');
    const calendarTrigger = document.getElementById('calendarTrigger');
    const dateInput = document.getElementById('date');
    const calendarDays = document.getElementById('calendarDays');
    const calendarHeader = document.getElementById('calendarHeader');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const clearCalendarBtn = document.getElementById('clearCalendarBtn');
    const selectCalendarBtn = document.getElementById('selectCalendarBtn');

    let currentDate = new Date();
    let selectedDate = null;

    // Month names in French
    const monthNames = [
        'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
        'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'
    ];

    // Open calendar modal
    calendarTrigger.addEventListener('click', function() {
        calendarModal.style.display = 'flex';
        
        // If input has a valid date, use it to initialize calendar
        const inputDate = parseDateInput(dateInput.value);
        if (inputDate) {
            currentDate = new Date(inputDate);
            selectedDate = new Date(inputDate);
        }
        
        generateCalendar(currentDate);
    });

    // Close calendar when clicking outside
    calendarModal.addEventListener('click', function(e) {
        if (e.target === calendarModal) {
            calendarModal.style.display = 'none';
        }
    });

    // Navigation between months
    prevMonthBtn.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() - 1);
        generateCalendar(currentDate);
    });

    nextMonthBtn.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() + 1);
        generateCalendar(currentDate);
    });

    // Clear selection
    clearCalendarBtn.addEventListener('click', function() {
        selectedDate = null;
        document.querySelectorAll('.day').forEach(day => {
            day.classList.remove('selected');
        });
        dateInput.value = '';
        calendarModal.style.display = 'none';
    });

    // Select date and close calendar
    selectCalendarBtn.addEventListener('click', function() {
        if (selectedDate) {
            const formattedDate = formatDate(selectedDate);
            dateInput.value = formattedDate;
            calendarModal.style.display = 'none';
        }
    });

    // Validate date input when user types manually
    dateInput.addEventListener('blur', function() {
        validateDateInput(this);
    });

    dateInput.addEventListener('input', function() {
        // Auto-format as user types
        autoFormatDate(this);
    });

    // Generate calendar
    function generateCalendar(date) {
        const year = date.getFullYear();
        const month = date.getMonth();
        
        // Update header
        calendarHeader.textContent = `${monthNames[month]} ${year}`;
        
        // Clear previous days
        calendarDays.innerHTML = '';
        
        // Get first day of month and number of days
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDay = firstDay.getDay();
        
        // Adjust for Monday as first day (0 = Monday, 6 = Sunday)
        const adjustedStartingDay = startingDay === 0 ? 6 : startingDay - 1;
        
        // Previous month days
        const prevMonthLastDay = new Date(year, month, 0).getDate();
        for (let i = adjustedStartingDay - 1; i >= 0; i--) {
            const day = document.createElement('div');
            day.className = 'day other-month';
            day.textContent = prevMonthLastDay - i;
            calendarDays.appendChild(day);
        }
        
        // Current month days
        const today = new Date();
        for (let i = 1; i <= daysInMonth; i++) {
            const day = document.createElement('div');
            day.className = 'day';
            day.textContent = i;
            
            // Check if today
            if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
                day.classList.add('today');
            }
            
            // Check if selected
            if (selectedDate && 
                i === selectedDate.getDate() && 
                month === selectedDate.getMonth() && 
                year === selectedDate.getFullYear()) {
                day.classList.add('selected');
            }
            
            day.addEventListener('click', function() {
                // Remove selected class from all days
                document.querySelectorAll('.day').forEach(d => {
                    d.classList.remove('selected');
                });
                
                // Add selected class to clicked day
                this.classList.add('selected');
                
                // Set selected date
                selectedDate = new Date(year, month, i);
            });
            
            calendarDays.appendChild(day);
        }
        
        // Next month days
        const totalCells = 42; // 6 weeks
        const cellsUsed = adjustedStartingDay + daysInMonth;
        const nextMonthDays = totalCells - cellsUsed;
        
        for (let i = 1; i <= nextMonthDays; i++) {
            const day = document.createElement('div');
            day.className = 'day other-month';
            day.textContent = i;
            calendarDays.appendChild(day);
        }
    }

    // Format date as "DD / MM / YYYY"
    function formatDate(date) {
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        return `${day} / ${month} / ${year}`;
    }

    // Parse date from input string
    function parseDateInput(dateString) {
        if (!dateString) return null;
        
        // Remove spaces and split by /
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

    // Auto-format date as user types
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
            input.style.borderColor = '#27ae60'; // Green for valid
        } else {
            input.style.borderColor = '#ff6b6b'; // Red for invalid
        }
    }

    // Initialize with current month
    generateCalendar(currentDate);
});