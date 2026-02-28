let todoInput = document.querySelector("#todo-input");
let searchInput = document.querySelector("#search-input");
let addBtn = document.querySelector(".add-btn");
let taskHolder = document.querySelector(".task-container");
let alertMessage = document.querySelector(".alert-message");

let tasks = getTask();
renderTask();

function getTask() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTask() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showAlert(message, type) {
  alertMessage.textContent = message;
  alertMessage.className = `alert-message ${type}`;

  setTimeout(() => {
    alertMessage.textContent = "";
    alertMessage.className = "alert-message";
  }, 3000);
}

function addTask() {
  let taskName = todoInput.value.trim();
  let same = tasks.some((t) => t.name.toLowerCase() === taskName.toLowerCase());

  if (taskName === "") {
    alert("Please enter task!");
    return;
  }

  if (same) {
    alert("Task already exists!");
    return;
  }

  const task = {
    id: Date.now(),
    name: taskName,
    completed: false,
  };

  tasks.push(task);
  saveTask();
  renderTask();
  showAlert("Task successfully added.", "add-message");
}

function renderTask(data = tasks) {
  todoInput.value = "";
  taskHolder.innerHTML = data
    .map(
      (t) => `
        <div class="add-task">
            <p data-id="${t.id}" class="text-task ${t.completed ? "completed-task" : ""}">${t.name}</p>
                <button data-id="${t.id}" class="edit-task">Edit</button>
                <button data-id="${t.id}" class="delete-task">Delete</button>
        </div>`,
    )
    .join("");
}

taskHolder.addEventListener("click", (e) => {
  let id = Number(e.target.dataset.id);
  if (!id) return;

  if (e.target.classList.contains("delete-task")) {
    tasks = tasks.filter((t) => t.id !== id);
    showAlert("Task removed.", "remove-message");
  } else if (e.target.classList.contains("edit-task")) {
    let changeName = prompt("Enter new name:");
    if (changeName !== "" && changeName !== null) {
      tasks = tasks.map((t) =>
        t.id === id ? { ...t, name: changeName.trim() } : t,
      );
      showAlert("Task updated.", "add-message");
    }
  } else if (e.target.classList.contains("text-task")) {
    tasks = tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t,
    );
  }

  saveTask();
  renderTask();
});

searchInput.addEventListener("input", () => {
  let text = searchInput.value.trim().toLowerCase();
  let filtered = tasks.filter((s) => s.name.toLowerCase().includes(text));
  renderTask(filtered);
});

addBtn.addEventListener("click", addTask);
todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});
