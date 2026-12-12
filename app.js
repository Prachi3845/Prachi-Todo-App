let tasks = [];
let currentFilter = "all";

// HTML Elements
const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list");
const count = document.getElementById("count");

// Load saved tasks
function load() {
    try {
        return JSON.parse(localStorage.getItem("tasks")) || [];
    } catch (error) {
        return [];
    }
}

// Save tasks
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function render() {
    list.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.done;
        if (currentFilter === "done") return task.done;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.dataset.id = task.id;
        li.className = task.done ? "done" : "";

        const label = document.createElement("span");
        label.textContent = task.text;

        const toggle = document.createElement("button");
        toggle.textContent = task.done ? "Undo" : "Done";
        toggle.dataset.action = "toggle";

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.dataset.action = "delete";

        li.append(label, toggle, del);
        list.append(li);
    });

    count.textContent =
        tasks.filter(task => !task.done).length + " left";
}

// Add new task
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const text = input.value.trim();

    if (!text) return;

    tasks.push({
        id: Date.now(),
        text: text,
        done: false
    });

    input.value = "";
    save();
    render();
});

// Complete and Delete tasks
list.addEventListener("click", function(e) {
    const action = e.target.dataset.action;

    if (!action) return;

    const li = e.target.closest("li");
    if (!li) return;

    const id = Number(li.dataset.id);

    if (action === "delete") {
        tasks = tasks.filter(task => task.id !== id);
    }

    if (action === "toggle") {
        tasks.forEach(task => {
            if (task.id === id) {
                task.done = !task.done;
            }
        });
    }

    save();
    render();
});

// Filter tasks
document.querySelector(".filters").addEventListener("click", function(e) {
    const filter = e.target.dataset.filter;

    if (!filter) return;

    currentFilter = filter;
    render();
});

// Clear completed tasks
document.getElementById("clear-completed").addEventListener("click", function() {
    tasks = tasks.filter(task => !task.done);

    save();
    render();
});

// Display Date and Time
function updateDateTime() {
    const now = new Date();

    document.getElementById("current-date").textContent =
        now.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric"
        });

    document.getElementById("current-time").textContent =
        now.toLocaleTimeString("en-IN");
}

// Update time every second
updateDateTime();
setInterval(updateDateTime, 1000);

// Start application
tasks = load();
render();