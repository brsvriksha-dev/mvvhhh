// Initialize calendar
const CURRENT_YEAR = 2026;
const START_YEAR = 2026;
const END_YEAR = 2125;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

let currentYear = CURRENT_YEAR;
let selectedDate = null;

// DOM Elements
const prevYearBtn = document.getElementById('prev-year');
const nextYearBtn = document.getElementById('next-year');
const calendarContainer = document.querySelector('.calendar');

// Event Listeners
prevYearBtn.addEventListener('click', () => changeYear(-1));
nextYearBtn.addEventListener('click', () => changeYear(1));

function changeYear(direction) {
    const newYear = currentYear + direction;
    if (newYear >= START_YEAR && newYear <= END_YEAR) {
        currentYear = newYear;
        renderCalendar();
    }
    updateButtonStates();
}

function updateButtonStates() {
    prevYearBtn.disabled = currentYear === START_YEAR;
    nextYearBtn.disabled = currentYear === END_YEAR;
}

function renderCalendar() {
    calendarContainer.innerHTML = `
        <div class="year-header">
            <h2>${currentYear}</h2>
        </div>
        <div class="months-grid">
            ${MONTHS.map((month, index) => renderMonth(currentYear, index)).join('')}
        </div>
    `;
}

function renderMonth(year, monthIndex) {
    const firstDay = new Date(year, monthIndex, 1);
    const lastDay = new Date(year, monthIndex + 1, 0);
    const startingDayOfWeek = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    
    let html = `
        <div class="month">
            <div class="month-header">
                <h3>${MONTHS[monthIndex]} ${year}</h3>
            </div>
            <div class="weekdays">
                ${WEEKDAYS.map(day => `<div class="weekday">${day}</div>`).join('')}
            </div>
            <div class="days">
    `;
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
        html += '<div class="day empty"></div>';
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, monthIndex, day);
        const isToday = isDateToday(date);
        const dayClass = isToday ? 'day today' : 'day';
        
        html += `
            <div class="${dayClass}" data-date="${year}-${monthIndex}-${day}" onclick="selectDate(this)">
                ${day}
            </div>
        `;
    }
    
    html += `
            </div>
        </div>
    `;
    
    return html;
}

function isDateToday(date) {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
}

function selectDate(element) {
    // Remove previous selection
    document.querySelectorAll('.day.selected').forEach(el => {
        if (!el.classList.contains('today')) {
            el.classList.remove('selected');
        }
    });
    
    // Add selection to clicked element
    if (!element.classList.contains('empty')) {
        element.classList.add('selected');
        const dateStr = element.getAttribute('data-date');
        const [year, month, day] = dateStr.split('-');
        selectedDate = new Date(year, month, day);
        console.log('Selected date:', selectedDate.toDateString());
    }
}

// Initial render
renderCalendar();
updateButtonStates();

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') changeYear(-1);
    if (e.key === 'ArrowRight') changeYear(1);
});

// Smooth transitions
window.addEventListener('resize', () => {
    renderCalendar();
});

// Auto-scroll to today
function scrollToToday() {
    const todayElement = document.querySelector('.day.today');
    if (todayElement) {
        todayElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Call on load
scrollToToday();