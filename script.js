// Get DOM elements
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const taskCounter = document.getElementById('task-counter');
const inputArea = document.querySelector('.input-area');

// Initialize tasks array
let tasks = [];

// Load tasks from localStorage when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    updateTaskCounter();
    addFilterButtons();
});

// Add task when form is submitted
inputArea.addEventListener('submit', (e) => {
    e.preventDefault();
    addTask();
});

// Add task when button is clicked
addTaskBtn.addEventListener('click', (e) => {
    e.preventDefault();
    addTask();
});

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }
    
    // Create task object
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toLocaleString()
    };
    
    // Add to tasks array
    tasks.push(task);
    
    // Save to localStorage
    saveTasks();
    
    // Render the task
    renderTask(task);
    
    // Clear input
    taskInput.value = '';
    
    // Update counter
    updateTaskCounter();
    
    // Show success message
    showMessage('Task added successfully!', 'success');
}

// Function to render a task
function renderTask(task) {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.setAttribute('data-id', task.id);
    
    li.innerHTML = `
        <div class="task-content">
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
            <span class="task-text">${task.text}</span>
            <span class="task-date">${task.createdAt}</span>
        </div>
        <div class="task-actions">
            <button class="edit-btn"><i class='bx bx-edit'></i></button>
            <button class="delete-btn"><i class='bx bx-trash'></i></button>
        </div>
    `;
    
    // Add event listeners for the task
    const checkbox = li.querySelector('.task-checkbox');
    checkbox.addEventListener('change', () => toggleTask(task.id));
    
    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => deleteTask(task.id));
    
    const editBtn = li.querySelector('.edit-btn');
    editBtn.addEventListener('click', () => editTask(task.id));
    
    taskList.appendChild(li);
}

// Function to toggle task completion
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    
    saveTasks();
    updateTaskCounter();
    
    // Update the visual state
    const taskElement = document.querySelector(`[data-id="${id}"]`);
    if (taskElement) {
        taskElement.classList.toggle('completed');
    }
    
    // Check if all tasks are completed
    checkAllCompleted();
}

// Function to delete a task
function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        
        const taskElement = document.querySelector(`[data-id="${id}"]`);
        if (taskElement) {
            taskElement.remove();
        }
        
        updateTaskCounter();
        showMessage('Task deleted!', 'warning');
        
        // Check if all tasks are completed after deletion
        checkAllCompleted();
    }
}

// Function to edit a task
function editTask(id) {
    const task = tasks.find(task => task.id === id);
    if (!task) return;
    
    const newText = prompt('Edit your task:', task.text);
    
    if (newText !== null && newText.trim() !== '') {
        task.text = newText.trim();
        saveTasks();
        
        // Update the task in the DOM
        const taskElement = document.querySelector(`[data-id="${id}"]`);
        if (taskElement) {
            const taskTextElement = taskElement.querySelector('.task-text');
            taskTextElement.textContent = newText.trim();
        }
        
        showMessage('Task updated successfully!', 'success');
    }
}

// Function to update the task counter
function updateTaskCounter() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    
    taskCounter.textContent = `Completed: ${completedTasks} / ${totalTasks}`;
    
    // Hide/show the image based on whether there are tasks
    const image = document.querySelector('.image');
    if (totalTasks > 0) {
        image.style.display = 'none';
    } else {
        image.style.display = 'block';
    }
}

// Function to save tasks to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Function to load tasks from localStorage
function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
        
        // Clear the task list
        taskList.innerHTML = '';
        
        // Render all tasks
        tasks.forEach(task => renderTask(task));
    }
}

// Function to show temporary messages
function showMessage(message, type) {
    // Remove any existing message
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageElement = document.createElement('div');
    messageElement.className = `message ${type}`;
    messageElement.textContent = message;
    
    // Add styles for the message
    messageElement.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 10px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        transition: opacity 0.3s;
        opacity: 0;
    `;
    
    // Set background color based on type
    if (type === 'success') {
        messageElement.style.backgroundColor = 'rgba(30, 220, 34, 0.8)';
    } else if (type === 'warning') {
        messageElement.style.backgroundColor = 'rgba(255, 165, 0, 0.8)';
    } else {
        messageElement.style.backgroundColor = 'rgba(255, 194, 209, 0.8)';
    }
    
    // Add to DOM
    document.body.appendChild(messageElement);
    
    // Animate in
    setTimeout(() => {
        messageElement.style.opacity = '1';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        messageElement.style.opacity = '0';
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.parentNode.removeChild(messageElement);
            }
        }, 300);
    }, 3000);
}

// 🌸 Function to blast flowers
function blastFlowers() {
    const numFlowers = 40; // number of flowers
    
    for (let i = 0; i < numFlowers; i++) {
        const flower = document.createElement('div');
        flower.classList.add('flower');
        flower.innerHTML = '💐🌺';
        flower.style.cssText = `
            position: fixed;
            font-size: ${Math.random() * 20 + 15}px;
            left: ${Math.random() * 100}vw;
            top: -50px;
            z-index: 10000;
            pointer-events: none;
            animation: fall ${Math.random() * 3 + 2}s linear forwards;
        `;
        
        document.body.appendChild(flower);
        
        // Remove flower after animation
        setTimeout(() => {
            if (flower.parentNode) {
                flower.parentNode.removeChild(flower);
            }
        }, 5000);
    }
    
    // Show celebration message after a short delay
    setTimeout(() => {
        showMessage('🎉 All tasks completed! Amazing job! 🎉', 'success');
    }, 1000);
}

// ✅ Check if all tasks are completed
function checkAllCompleted() {
    if (tasks.length === 0) return; // No tasks
    
    const allCompleted = tasks.every(task => task.completed);
    
    if (allCompleted) {
        blastFlowers();
    }
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl+Enter to add task
    if (e.ctrlKey && e.key === 'Enter') {
        addTask();
    }
    
    // Escape to clear input
    if (e.key === 'Escape') {
        taskInput.value = '';
        taskInput.focus();
    }
});

// Add filter functionality
function addFilterButtons() {
    // Check if filter buttons already exist
    if (document.querySelector('.filter-container')) return;
    
    const filterContainer = document.createElement('div');
    filterContainer.className = 'filter-container';
    filterContainer.innerHTML = `
        <button class="filter-btn active" data-filter="all">All</button>
        <button class="filter-btn" data-filter="active">Active</button>
        <button class="filter-btn" data-filter="completed">Completed</button>
        <button class="clear-all-btn" id="clear-all">Clear All</button>
    `;
    
    // Insert after the input area
    inputArea.parentNode.insertBefore(filterContainer, inputArea.nextSibling);
    
    // Add event listeners to filter buttons
    const filterButtons = filterContainer.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter tasks
            const filter = button.getAttribute('data-filter');
            filterTasks(filter);
        });
    });
    
    // Add event listener for clear all button
    const clearAllBtn = document.getElementById('clear-all');
    clearAllBtn.addEventListener('click', clearAllTasks);
}

// Function to filter tasks
function filterTasks(filter) {
    const taskItems = document.querySelectorAll('.task-item');
    
    taskItems.forEach(item => {
        switch(filter) {
            case 'all':
                item.style.display = 'flex';
                break;
            case 'active':
                item.style.display = item.classList.contains('completed') ? 'none' : 'flex';
                break;
            case 'completed':
                item.style.display = item.classList.contains('completed') ? 'flex' : 'none';
                break;
        }
    });
}

// Function to clear all tasks
function clearAllTasks() {
    if (tasks.length === 0) {
        showMessage('No tasks to clear!', 'warning');
        return;
    }
    
    if (confirm('Are you sure you want to delete ALL tasks?')) {
        tasks = [];
        saveTasks();
        taskList.innerHTML = '';
        updateTaskCounter();
        showMessage('All tasks cleared!', 'warning');
    }
}