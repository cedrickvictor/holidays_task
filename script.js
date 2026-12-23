// TaskMate - Level 3 Holiday Project
// Concepts: variables, arrays, objects, functions, events, conditions and localStorage.

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskCategory = document.getElementById("taskCategory");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const progressNumber = document.getElementById("progressNumber");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const clearCompletedButton = document.getElementById("clearCompleted");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("taskmate-tasks")) || [];
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("taskmate-tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  let visibleTasks = tasks.filter(function(task) {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  if (visibleTasks.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.className = "empty-state";
    emptyMessage.textContent = tasks.length === 0
      ? "No tasks yet. Add your first task above."
      : "There are no tasks in this filter.";
    taskList.appendChild(emptyMessage);
  }

  visibleTasks.forEach(function(task) {
    const listItem = document.createElement("li");
    listItem.className = task.completed ? "task-item done" : "task-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark " + task.title + " as completed");
    checkbox.addEventListener("change", function() {
      toggleTask(task.id);
    });

    const details = document.createElement("div");
    details.className = "task-details";

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const category = document.createElement("span");
    category.className = "category";
    category.textContent = task.category;

    details.appendChild(title);
    details.appendChild(category);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", "Delete " + task.title);
    deleteButton.addEventListener("click", function() {
      deleteTask(task.id);
    });

    listItem.appendChild(checkbox);
    listItem.appendChild(details);
    listItem.appendChild(deleteButton);
    taskList.appendChild(listItem);
  });

  updateSummary();
}

function addTask(title, category) {
  const newTask = {
    id: Date.now(),
    title: title,
    category: category,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
}

function toggleTask(taskId) {
  tasks = tasks.map(function(task) {
    if (task.id === taskId) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });
  saveTasks();
  renderTasks();
}

function deleteTask(taskId) {
  tasks = tasks.filter(function(task) {
    return task.id !== taskId;
  });
  saveTasks();
  renderTasks();
}

function updateSummary() {
  const completedTasks = tasks.filter(function(task) {
    return task.completed;
  }).length;

  const totalTasks = tasks.length;
  const percentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  taskCount.textContent = totalTasks + (totalTasks === 1 ? " task" : " tasks");
  progressNumber.textContent = percentage + "%";
  progressBar.style.width = percentage + "%";
  progressText.textContent = completedTasks + " of " + totalTasks + " tasks completed";
}

taskForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const title = taskInput.value.trim();
  if (title === "") {
    alert("Please enter a task description.");
    return;
  }

  addTask(title, taskCategory.value);
  taskForm.reset();
  taskInput.focus();
});

filterButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    currentFilter = button.dataset.filter;

    filterButtons.forEach(function(item) {
      item.classList.remove("active");
    });
    button.classList.add("active");

    renderTasks();
  });
});

clearCompletedButton.addEventListener("click", function() {
  tasks = tasks.filter(function(task) {
    return !task.completed;
  });
  saveTasks();
  renderTasks();
});

renderTasks();
