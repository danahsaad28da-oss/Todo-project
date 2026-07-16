const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clearAllBtn = document.getElementById("clearAllBtn");
let tasksArray = [];

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }
  addTaskToUI(taskText);
  tasksArray.push(taskText);
  localStorage.setItem("tasks", JSON.stringify(tasksArray));
  taskInput.value = "";
}

function addTaskToUI(taskText) {
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = taskText;
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

addTaskBtn.addEventListener("click", addTask);

clearAllBtn.addEventListener("click", () => {
  taskList.innerHTML = "";
  tasksArray = [];
  localStorage.removeItem("tasks");
});

taskList.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete-btn")) {
    const li = e.target.parentElement;
    const text = li.querySelector("span").textContent;

    tasksArray = tasksArray.filter(task => task !== text);
    localStorage.setItem("tasks", JSON.stringify(tasksArray));
    li.remove();
  }
});

const savedTasks = JSON.parse(localStorage.getItem("tasks"));
if (savedTasks) {
  tasksArray = savedTasks;
  savedTasks.forEach(task => {
    addTaskToUI(task);
  });
}

const loadTasksBtn = document.getElementById("loadTasksBtn");
loadTasksBtn.addEventListener("click", () => {
  fetch("https://dummyjson.com/todos?limit=4")
    .then(response => response.json())
    .then(data => {
      data.todos.forEach(item => {
        addTaskToUI(item.todo);     
        tasksArray.push(item.todo); 
      });
    })
});
  localStorage.setItem("tasks", JSON.stringify(tasksArray)); 
