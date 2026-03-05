
let tasks = [
    { id: 1, title: 'Java Homwork', priority: 'High', status: 'Progress' },
    { id: 2, title: 'Korean Homwork', priority: 'Medium', status: 'Progress' },
    { id: 3, title: 'Java Project', priority: 'Low', status: 'Progress' }
];

let currentMode = 'add'; 
let editingTaskId = null;``
let deletingTaskId = null;

let formState = {
    title: '',
    priority: null,
    status: null
};


function renderTasks() {
    const container = document.getElementById('taskList');
    container.innerHTML = '';

    tasks.forEach(task => {
        const priColor = task.priority === 'High' ? 'text-priHigh' : (task.priority === 'Medium' ? 'text-priMed' : 'text-priLow');
        
        const taskEl = document.createElement('div');
        taskEl.className = 'bg-white rounded-2xl px-8 py-5 shadow-sm flex items-center font-bold text-[15px]';
        
        taskEl.innerHTML = `
            <div class="w-1/3">${task.title}</div>
            <div class="w-1/4 text-center ${priColor}">${task.priority}</div>
            <div class="w-1/4 text-center">${task.status}</div>
            <div class="w-1/6 flex justify-end gap-4 text-xl">
                <button onclick="openModal('edit', ${task.id})" class="text-blue-600 hover:text-blue-800 transition">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                </button>
                <button onclick="openDeleteModal(${task.id})" class="text-priHigh hover:text-red-700 transition">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
            </div>
        `;
        container.appendChild(taskEl);
    });
}

function openModal(mode, taskId = null) {
    currentMode = mode;
    const modal = document.getElementById('taskModal');
    const titleEl = document.getElementById('modalTitle');
    const actionsEl = document.getElementById('modalActions');
    
    resetForm();

    if (mode === 'add') {
        titleEl.textContent = 'Add Task';
        actionsEl.innerHTML = `
            <button onclick="saveTask()" class="bg-brandPurple text-white font-semibold py-2 px-8 rounded-xl hover:bg-purple-800 transition">Add</button>
        `;
    } else if (mode === 'edit') {
        titleEl.textContent = 'Task'; 
        editingTaskId = taskId;
        const task = tasks.find(t => t.id === taskId);
        
        document.getElementById('taskInput').value = task.title;
        setFormPriority(task.priority);
        setFormStatus(task.status);

        actionsEl.innerHTML = `
            <button onclick="closeModal('taskModal')" class="bg-priHigh text-white font-semibold py-2 px-8 rounded-xl hover:bg-red-600 transition">Cancel</button>
            <button onclick="saveTask()" class="bg-brandPurple text-white font-semibold py-2 px-8 rounded-xl hover:bg-purple-800 transition">Update</button>
        `;
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    resetForm();
}

function openDeleteModal(taskId) {
    deletingTaskId = taskId;
    const modal = document.getElementById('deleteModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function resetForm() {
    document.getElementById('taskInput').value = '';
    formState = { title: '', priority: null, status: null };
    updatePriorityUI();
    updateStatusUI();
}

function setFormPriority(priority) {
    formState.priority = priority;
    updatePriorityUI();
}

function setFormStatus(status) {
    formState.status = status;
    updateStatusUI();
}

function updatePriorityUI() {
    const config = {
        'High': { id: 'btnPriHigh', base: 'border-priHigh text-priHigh', active: 'bg-priHigh text-white' },
        'Medium': { id: 'btnPriMed', base: 'border-priMed text-priMed', active: 'bg-priMed text-white' },
        'Low': { id: 'btnPriLow', base: 'border-priLow text-priLow', active: 'bg-priLow text-white' }
    };

    for (const [key, val] of Object.entries(config)) {
        const el = document.getElementById(val.id);
        el.className = `px-6 py-1.5 rounded-full border-2 font-semibold transition ${val.base}`; 
        if (formState.priority === key) {
            el.classList.add(...val.active.split(' '));
            el.classList.remove('text-priHigh', 'text-priMed', 'text-priLow'); 
        }
    }
}

function updateStatusUI() {
    const config = {
        'To Do': 'btnStatTodo',
        'Progress': 'btnStatProg',
        'Done': 'btnStatDone'
    };

    for (const [key, id] of Object.entries(config)) {
        const el = document.getElementById(id);
        el.className = `px-6 py-1.5 rounded-full border-2 border-brandCyan font-semibold transition text-brandCyan`;
        if (formState.status === key) {
            el.classList.add('bg-brandCyan', 'text-white');
            el.classList.remove('text-brandCyan');
        }
    }
}

function saveTask() {
    const title = document.getElementById('taskInput').value.trim();
    if (!title || !formState.priority || !formState.status) {
        alert("Please fill out all fields.");
        return;
    }

    if (currentMode === 'add') {
        const newId = tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
        tasks.push({
            id: newId,
            title: title,
            priority: formState.priority,
            status: formState.status
        });
    } else if (currentMode === 'edit') {
        const index = tasks.findIndex(t => t.id === editingTaskId);
        if (index !== -1) {
            tasks[index] = {
                ...tasks[index],
                title: title,
                priority: formState.priority,
                status: formState.status
            };
        }
    }

    closeModal('taskModal');
    renderTasks();
}

function confirmDeleteTask() {
    if (deletingTaskId) {
        tasks = tasks.filter(t => t.id !== deletingTaskId);
        deletingTaskId = null;
        closeModal('deleteModal');
        renderTasks();
    }
}


document.addEventListener('DOMContentLoaded', renderTasks);