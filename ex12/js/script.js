const calendarYear = document.getElementById('calendar-year');
const calendarMonth = document.getElementById('calendar-month');
const calendarDay = document.getElementById('calendar-day');
const calendarWeekday = document.getElementById('calendar-weekday');
const greeting = document.getElementById('greeting');
const form = document.getElementById('calendar-form');
const dayInput = document.getElementById('day-input');
const monthInput = document.getElementById('month-input');
const yearInput = document.getElementById('year-input');

const weekdayFormatter = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

const renderCalendar = (day, month, year) => {
    const date = new Date(year, month - 1, day);
    calendarYear.textContent = year;
    calendarMonth.textContent = `Tháng ${month}`;
    calendarDay.textContent = day;
    calendarWeekday.textContent = weekdayFormatter.format(date);
};

const renderGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) {
        greeting.textContent = 'Chào buổi sáng!';
    } else if (hour < 18) {
        greeting.textContent = 'Chào buổi chiều!';
    } else {
        greeting.textContent = 'Chào buổi tối!';
    }
};

const initCalendar = () => {
    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();
    dayInput.value = day;
    monthInput.value = month;
    yearInput.value = year;
    renderCalendar(day, month, year);
    renderGreeting();
};

form.addEventListener('submit', (event) => {
    event.preventDefault();
    renderCalendar(Number(dayInput.value), Number(monthInput.value), Number(yearInput.value));
});

initCalendar();
