let tasks = [];
let currentFilter = "all";

// Select HTML elements
const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list");
const count = document.getElementById("count");
const clearButton = document.getElementById("clear");

// Load tasks from LocalStorage
function load() {
    try {
        return JSON.parse(localStorage.getItem("tasks")) || [];
    } catch (error) {
        return [];
    }
}

// Save tasks in LocalStorage
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function render() {
    list.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {
        if (currentFilter === "active") {
            return !task.done;
        }

        if (currentFilter === "done") {
            return task.done;
        }

        return true;
    });

    filteredTasks.forEach(function(task) {
        const li = document.createElement("li");
        li.dataset.id = task.id;
        li.className = task.done ? "done" : "";

        const span = document.createElement("span");
        span.textContent = task.text;

        const doneButton = document.createElement("button");
        doneButton.textContent = task.done ? "Undo" : "Done";
        doneButton.dataset.action = "toggle";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";

        li.append(span, doneButton, deleteButton);
        list.append(li);
    });

    let remaining = tasks.filter(function(task) {
        return !task.done;
    }).length;

    count.textContent = remaining + " tasks left";
}

// Add new task
form.addEventListener("submit", function(event) {
    event.preventDefault();

    let taskText = input.value.trim();

    if (taskText === "") {
        return;
    }

    tasks.push({
        id: Date.now(),
        text: taskText,
        done: false
    });

    input.value = "";

    save();
    render();
});

// Complete or delete tasks
list.addEventListener("click", function(event) {
    const action = event.target.dataset.action;

    if (!action) {
        return;
    }

    const li = event.target.closest("li");
    const id = Number(li.dataset.id);

    if (action === "delete") {
        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });
    }

    if (action === "toggle") {
        tasks.forEach(function(task) {
            if (task.id === id) {
                task.done = !task.done;
            }
        });
    }

    save();
    render();
});

// Change filters
document.querySelector(".filters").addEventListener("click", function(event) {
    const filter = event.target.dataset.filter;

    if (!filter) {
        return;
    }

    currentFilter = filter;
    render();
});

// Clear completed tasks
clearButton.addEventListener("click", function() {
    tasks = tasks.filter(function(task) {
        return !task.done;
    });

    save();
    render();
});

// Load saved tasks when page opens
tasks = load();
render();