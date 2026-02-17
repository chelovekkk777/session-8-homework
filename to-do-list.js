// Selecting elements from the DOM
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const counter = document.getElementById('counter');
const clearAllBtn = document.getElementById('clear-all');

let tasks = [];

// Function to update the task counter
function updateCounter() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    counter.innerText = `Total: ${total} | Completed: ${completed}`;
    console.log(`Counter updated: ${total} total, ${completed} completed`);
}

// Function to add a new task
function addTask() {
    const taskText = input.value.trim();
    
    if (taskText === "") {
        console.warn("Attempted to add an empty task");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    input.value = ""; // Clear input
    console.log("Task added:", newTask);
    renderTasks();
}

// Function to render tasks to the screen
function renderTasks() {
    todoList.innerHTML = ""; // Clear list before re-rendering

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <span onclick="toggleTask(${task.id})">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        `;
        
        todoList.appendChild(li);
    });

    updateCounter();
}

// Toggle completion status
window.toggleTask = function(id) {
    tasks = tasks.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    console.log(`Task ${id} toggled`);
    renderTasks();
};

// Delete a specific task
window.deleteTask = function(id) {
    tasks = tasks.filter(task => task.id !== id);
    console.log(`Task ${id} deleted`);
    renderTasks();
};

// Clear all tasks
clearAllBtn.addEventListener('click', () => {
    tasks = [];
    console.log("All tasks cleared");
    renderTasks();
});

// Event listener for the Add button
addBtn.addEventListener('click', addTask);

// Allow pressing "Enter" to add task
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});