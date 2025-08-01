document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
  document.getElementById("darkModeToggle").addEventListener("click", toggleDarkMode);
});

function toggleDarkMode() {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}

function addTask() {
  const input = document.getElementById("taskInput");
  const priority = document.getElementById("prioritySelect").value;
  const taskText = input.value.trim();

  if (!taskText) return alert("Please enter a task.");

  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  if (tasks.some(t => t.text === taskText)) {
    return alert("Task already exists.");
  }

  const task = { id: crypto.randomUUID(), text: taskText, priority };
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  createTaskElement(task);

  input.value = "";
  toggleEmptyMessage();
}

function createTaskElement({ id, text, priority }) {
  const li = document.createElement("li");
  li.classList.add(priority.toLowerCase());
  li.setAttribute("data-id", id);

  const taskSpan = document.createElement("span");
  taskSpan.className = "task-text";
  taskSpan.textContent = text;

  const actions = document.createElement("div");
  actions.className = "actions";

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "edit-btn";
  editBtn.onclick = () => editTask(id);

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.className = "remove-btn";
  removeBtn.onclick = () => removeTask(id);

  actions.appendChild(editBtn);
  actions.appendChild(removeBtn);

  li.appendChild(taskSpan);
  li.appendChild(actions);
  document.getElementById("taskList").appendChild(li);
}

function editTask(id) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  const newText = prompt("Edit task:", task.text);
  const newPriority = prompt("Edit priority (Low, Medium, High):", task.priority);

  if (newText && newPriority) {
    task.text = newText.trim();
    task.priority = newPriority;

    localStorage.setItem("tasks", JSON.stringify(tasks));
    reloadTaskList();
  }
}

function removeTask(id) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(task => task.id !== id);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  reloadTaskList();
}

function loadTasks() {
  const savedMode = localStorage.getItem("darkMode");
  if (savedMode === "true") {
    document.body.classList.add("dark");
  }

  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(createTaskElement);
  toggleEmptyMessage();
}

function reloadTaskList() {
  document.getElementById("taskList").innerHTML = "";
  loadTasks();
}

function toggleEmptyMessage() {
  const list = document.getElementById("taskList");
  document.getElementById("emptyMessage").style.display = list.children.length ? "none" : "block";
}
