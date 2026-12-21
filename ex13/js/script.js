const clockFrame = document.getElementById('clock-frame');
const greeting = document.getElementById('greeting');

const digitImages = {
    hour: [document.getElementById('hour-tens'), document.getElementById('hour-units')],
    minute: [document.getElementById('minute-tens'), document.getElementById('minute-units')],
    second: [document.getElementById('second-tens'), document.getElementById('second-units')]
};

const formatTwoDigits = (value) => String(value).padStart(2, '0');

const digitSource = (digit) => `images/${formatTwoDigits(digit)}.gif`;

const renderDigits = (images, value) => {
    const tens = Math.floor(value / 10);
    const units = value % 10;
    images[0].src = digitSource(tens);
    images[1].src = digitSource(units);
};

const renderGreeting = (hour) => {
    if (hour < 12) {
        greeting.textContent = 'Chào buổi sáng';
    } else if (hour < 18) {
        greeting.textContent = 'Chào buổi chiều';
    } else {
        greeting.textContent = 'Chào buổi tối';
    }
};

const updateClock = () => {
    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();
    const second = now.getSeconds();

    renderDigits(digitImages.hour, hour);
    renderDigits(digitImages.minute, minute);
    renderDigits(digitImages.second, second);
    renderGreeting(hour);

    clockFrame.setAttribute(
        'aria-label',
        `Đồng hồ số chỉ ${formatTwoDigits(hour)} giờ ${formatTwoDigits(minute)} phút ${formatTwoDigits(second)} giây`
    );
};

updateClock();
setInterval(updateClock, 1000);
