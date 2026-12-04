const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const statusMessage = document.getElementById("status-message");
const formError = document.getElementById("form-error");

function setBannerMessage(element, message) {
  element.textContent = message;
  element.style.display = message ? "block" : "none";
}

export function showStatus(message) {
  setBannerMessage(statusMessage, message);
}

export function showFormError(message) {
  setBannerMessage(formError, message);
}

export function updateCount(tasks) {
  const completedCount = tasks.filter((task) => task.completed).length;
  taskCount.textContent = `${completedCount} of ${tasks.length} completed`;
}

function createButton(text, className, taskId) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.dataset.id = taskId;
  button.textContent = text;
  return button;
}

function createTaskElement(task) {
  const item = document.createElement("li");
  item.className = task.completed ? "task-item completed" : "task-item";

  const title = document.createElement("span");
  title.className = "task-title";
  title.textContent = task.title;

  const actions = document.createElement("div");
  actions.className = "task-actions";
  actions.append(
    createButton(task.completed ? "Undo" : "Done", "btn-complete", task.id),
    createButton("Delete", "btn-delete", task.id)
  );

  item.append(title, actions);
  return item;
}

export function renderTasks(tasks) {
  if (tasks.length === 0) {
    taskList.replaceChildren();
    showStatus("No tasks yet. Add one above!");
    return;
  }

  showStatus("");
  const items = tasks.map(createTaskElement);
  taskList.replaceChildren(...items);
}
