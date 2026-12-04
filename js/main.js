import { fetchTasks } from "./api.js";
import { showStatus, showFormError, updateCount, renderTasks } from "./ui.js";

let tasks = [];

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

function refreshApp() {
  renderTasks(tasks);
  updateCount(tasks);
}

function addTask(title) {
  const newTask = {
    id: Date.now(),
    title,
    completed: false,
  };
  tasks.unshift(newTask);
  refreshApp();
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  refreshApp();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  refreshApp();
}

async function loadApp() {
  showStatus("Loading tasks...");

  try {
    tasks = await fetchTasks();
    refreshApp();
  } catch (error) {
    console.error("Failed to load tasks:", error);
    showStatus("Could not load tasks. Please check your internet and refresh.");
  }
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskInput.value.trim();
  if (!title) {
    showFormError("Please type a task before adding.");
    return;
  }

  showFormError("");
  addTask(title);
  taskInput.value = "";
});

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const id = Number(button.dataset.id);

  if (button.classList.contains("btn-complete")) {
    toggleTask(id);
  } else if (button.classList.contains("btn-delete")) {
    deleteTask(id);
  }
});

loadApp();
