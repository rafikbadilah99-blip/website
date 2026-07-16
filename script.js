document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const priorityInput = document.getElementById('priority-input');
    const addBtn = document.getElementById('add-btn');
    const lists = document.querySelectorAll('.task-list');

    loadTasks();

    addBtn.addEventListener('click', createNewTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') createNewTask();
    });

    function createNewTask() {
        const text = taskInput.value.trim();
        const priority = priorityInput.value;

        if (!text) {
            alert('Teks tugas tidak boleh kosong!');
            return;
        }

        const id = 'task-' + Date.now();
        renderTask(text, priority, 'todo-list', id);
        taskInput.value = '';
        saveTasks();
    }

    function renderTask(text, priority, columnId, id) {
        const card = document.createElement('div');
        card.classList.add('task-card');
        card.setAttribute('draggable', 'true');
        card.setAttribute('id', id);
        card.setAttribute('data-priority', priority);

        card.innerHTML = `
            <p class="task-text">${text}</p>
            <div class="card-footer">
                <span class="tag-badge tag-${priority}">${priority.toUpperCase()}</span>
                <button class="action-btn" title="Hapus Tugas">🗑️</button>
            </div>
        `;

        card.addEventListener('dragstart', () => card.classList.add('dragging'));
        card.addEventListener('dragend', () => {
            card.classList.remove('dragging');
            saveTasks();
        });

        card.querySelector('.action-btn').addEventListener('click', () => {
            card.remove();
            saveTasks();
        });

        const targetColumn = document.getElementById(columnId);
        if (targetColumn) {
            targetColumn.appendChild(card);
        }
    }

    lists.forEach(list => {
        list.addEventListener('dragover', (e) => {
            e.preventDefault();
            const draggingCard = document.querySelector('.dragging');
            if (draggingCard) {
                list.appendChild(draggingCard);
            }
        });
    });

    function saveTasks() {
        const tasks = [];
        document.querySelectorAll('.task-card').forEach(card => {
            tasks.push({
                id: card.id,
                text: card.querySelector('.task-text').innerText,
                priority: card.getAttribute('data-priority'),
                columnId: card.parentElement.id
            });
        });
        localStorage.setItem('flowspace-tasks', JSON.stringify(tasks));
    }

    function loadTasks() {
        const saved = JSON.parse(localStorage.getItem('flowspace-tasks')) || [];
        saved.forEach(t => renderTask(t.text, t.priority, t.columnId, t.id));
    }
});