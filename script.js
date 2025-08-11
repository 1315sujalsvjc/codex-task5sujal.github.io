document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const taskCount = document.getElementById('taskCount');
    const emptyState = document.getElementById('emptyState');

    let tasks = [];

    const updateTaskCount = () => {
        taskCount.textContent = `${tasks.length} tasks`;
        emptyState.style.display = tasks.length === 0 ? 'block' : 'none';
    };

    const renderTasks = () => {
        taskList.innerHTML = '';
        tasks.forEach((task, index) => {
            const taskItem = document.createElement('li');
            taskItem.className = 'task-item';
            taskItem.innerHTML = `
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
                <span class="task-text ${task.completed ? 'completed' : ''}">${task.text}</span>
                <div class="task-actions">
                    <button class="btn-danger" data-index="${index}">Delete</button>
                </div>
            `;
            taskList.appendChild(taskItem);
        });
        updateTaskCount();
    };

    const addTask = () => {
        const taskText = taskInput.value.trim();
        if (taskText) {
            tasks.push({ text: taskText, completed: false });
            taskInput.value = '';
            renderTasks();
        }
    };

    const handleTaskListClick = (event) => {
        const target = event.target;
        const index = target.dataset.index;

        if (target.classList.contains('task-checkbox')) {
            tasks[index].completed = target.checked;
            renderTasks();
        } else if (target.classList.contains('btn-danger')) {
            tasks.splice(index, 1);
            renderTasks();
        }
    };

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });
    taskList.addEventListener('click', handleTaskListClick);
});
