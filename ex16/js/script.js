const tasks = [
    { name: 'Đọc chương HTML5 cơ bản', done: true },
    { name: 'Làm bài tập CSS Grid', done: false },
    { name: 'Quay video OBS nộp bài', done: false }
];

const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const footerCounter = document.getElementById('footer-counter');

const escapeHtml = (text) => text.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[char]));

const taskTemplate = (task, index) => `
    <li class="task-item${task.done ? ' done' : ''}" data-index="${index}">
        <input class="task-check" type="checkbox"${task.done ? ' checked' : ''} aria-label="Đánh dấu hoàn thành: ${escapeHtml(task.name)}">
        <span class="task-name">${escapeHtml(task.name)}</span>
        <button class="delete-button" type="button">Xoá</button>
    </li>
`;

const updateFooter = () => {
    const remaining = tasks.filter((task) => !task.done).length;
    footerCounter.textContent = `Còn ${remaining} việc chưa hoàn thành`;
};

const renderTasks = () => {
    taskList.innerHTML = tasks.map(taskTemplate).join('');
    updateFooter();
};

taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = taskInput.value.trim();
    if (name === '') {
        taskInput.focus();
        return;
    }
    tasks.push({ name, done: false });
    taskInput.value = '';
    renderTasks();
    taskInput.focus();
});

taskList.addEventListener('click', (event) => {
    const item = event.target.closest('.task-item');
    if (!item) {
        return;
    }
    const index = Number(item.dataset.index);

    if (event.target.closest('.delete-button')) {
        tasks.splice(index, 1);
    } else {
        tasks[index].done = !tasks[index].done;
    }
    renderTasks();
});

renderTasks();
