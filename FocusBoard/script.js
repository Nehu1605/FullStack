

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const prioritySelect = document.getElementById("priority-select");
const taskList = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");
const themeToggle = document.getElementById("theme-toggle");
const filterBar = document.getElementById("filter-bar");
const clearCompleted = document.getElementById("clear-completed");



let tasks = JSON.parse(
    localStorage.getItem("focusboard_tasks") || "[]"
);

let currentFilter = "all";

let currentTheme =
    localStorage.getItem("focusboard_theme") || "light";



function saveTasks() {
    localStorage.setItem(
        "focusboard_tasks",
        JSON.stringify(tasks)
    );
}


taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const text = taskInput.value.trim();
    const priority = prioritySelect.value;

    if (text === "") {
        return;
    }

    const newTask = {
        id: Math.max(
            Date.now(),
            ...tasks.map(task => task.id + 1)
        ),
        text: text,
        priority: priority,
        completed: false
    };

    tasks.push(newTask);

    taskForm.reset();

    saveTasks();
    renderTasks();

    taskInput.focus();
});




function toggleTask(id) {

    tasks = tasks.map(function (task) {

        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveTasks();
    renderTasks();
}


function deleteTask(id) {

    tasks = tasks.filter(function (task) {
        return task.id !== id;
    });

    saveTasks();
    renderTasks();
}


filterBar.addEventListener("click", function (event) {

    const button = event.target.closest(".filter-btn");

    if (!button) {
        return;
    }

    currentFilter = button.dataset.filter;

    document.querySelectorAll(".filter-btn")
        .forEach(function (btn) {
            btn.classList.remove("active");
        });

    button.classList.add("active");

    renderTasks();
});


// 8. GET FILTERED TASKS

function getFilteredTasks() {

    if (currentFilter === "active") {

        return tasks.filter(function (task) {
            return !task.completed;
        });

    } else if (currentFilter === "completed") {

        return tasks.filter(function (task) {
            return task.completed;
        });

    }

    return tasks;
}


// 9. UPDATE TASK COUNTER

function updateCounter() {

    const remainingTasks = tasks.filter(function (task) {
        return !task.completed;
    }).length;

    taskCounter.textContent =
        `${remainingTasks} ${
            remainingTasks === 1 ? "task" : "tasks"
        } remaining`;
}


// 10. RENDER TASKS

function renderTasks() {

    // Clear previously rendered tasks
    taskList.replaceChildren();

    const filteredTasks = getFilteredTasks();

    filteredTasks.forEach(function (task) {

        // Create list item
        const li = document.createElement("li");

        li.classList.add(
            "task-item",
            `priority-${task.priority}`
        );

        // Apply completed styling
        if (task.completed) {
            li.classList.add("completed");
        }


        // ----------------------------------
        // CREATE CHECKBOX
        // ----------------------------------

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;

        checkbox.setAttribute(
            "aria-label",
            `Complete task: ${task.text}`
        );

        checkbox.addEventListener("change", function () {
            toggleTask(task.id);
        });


        // ----------------------------------
        // CREATE TASK TEXT
        // ----------------------------------

        const taskText = document.createElement("span");

        taskText.className = "task-text";

        // XSS-safe rendering
        taskText.textContent = task.text;

        taskText.title = "Double-click to edit";

        let clickTimer;

        // Single click to complete task
        taskText.addEventListener("click", function () {

            clearTimeout(clickTimer);

            clickTimer = setTimeout(function () {
                toggleTask(task.id);
            }, 300);

        });

        // Double-click to edit task
        taskText.addEventListener("dblclick", function () {

            clearTimeout(clickTimer);

            editTask(task.id, taskText);

        });


        // ----------------------------------
        // CREATE PRIORITY BADGE
        // ----------------------------------

        const badge = document.createElement("span");

        badge.className = "priority-badge";
        badge.textContent = task.priority;


        // ----------------------------------
        // CREATE DELETE BUTTON
        // ----------------------------------

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "✕";

        deleteButton.setAttribute(
            "aria-label",
            `Delete task: ${task.text}`
        );

        deleteButton.title = "Delete task";

        deleteButton.addEventListener("click", function () {
            deleteTask(task.id);
        });


        // ----------------------------------
        // APPEND ELEMENTS
        // ----------------------------------

        li.appendChild(checkbox);
        li.appendChild(taskText);
        li.appendChild(badge);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

    // Update remaining task count
    updateCounter();
}


// 11. APPLY THEME

function applyTheme() {

    const isDark = currentTheme === "dark";

    document.body.classList.toggle(
        "dark-theme",
        isDark
    );

    if (isDark) {

        themeToggle.textContent = "☀ Light Mode";

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

    }

    // Save selected theme
    localStorage.setItem(
        "focusboard_theme",
        currentTheme
    );
}


// 12. TOGGLE LIGHT AND DARK MODE

themeToggle.addEventListener("click", function () {

    if (currentTheme === "light") {

        currentTheme = "dark";

    } else {

        currentTheme = "light";

    }

    applyTheme();
});


// 13. CLEAR COMPLETED TASKS

clearCompleted.addEventListener("click", function () {

    tasks = tasks.filter(function (task) {
        return !task.completed;
    });

    saveTasks();
    renderTasks();
});


// 14. INLINE TASK EDITING (BONUS FEATURE)

function editTask(id, textElement) {

    const task = tasks.find(function (task) {
        return task.id === id;
    });

    if (!task) {
        return;
    }

    // Create editable input
    const input = document.createElement("input");

    input.type = "text";
    input.className = "edit-input";
    input.value = task.text;

    input.setAttribute(
        "aria-label",
        "Edit task"
    );

    // Replace text with input field
    textElement.replaceWith(input);

    input.focus();
    input.select();

    let finished = false;


    // Save or cancel editing
    function finishEdit(save) {

        if (finished) {
            return;
        }

        finished = true;

        const newText = input.value.trim();

        if (save && newText !== "") {

            tasks = tasks.map(function (task) {

                if (task.id === id) {

                    return {
                        ...task,
                        text: newText
                    };

                }

                return task;

            });

            saveTasks();
        }

        renderTasks();
    }


    // Handle Enter and Escape keys
    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            finishEdit(true);

        }

        if (event.key === "Escape") {

            finishEdit(false);

        }

    });


    // Save when clicking outside the input
    input.addEventListener("blur", function () {

        finishEdit(true);

    });
}


// 15. INITIALIZE APPLICATION

applyTheme();
renderTasks();
