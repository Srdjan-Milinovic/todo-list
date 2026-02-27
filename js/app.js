let todoInput = document.querySelector("#todo-input");
let searchInput = document.querySelector("#search-input");
let addBtn = document.querySelector(".add-btn");
let taskHolder = document.querySelector(".task-container");

let tasks = [];

function getTask() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

tasks = getTask();

renderTask(getTask());

function saveTask() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  let taskName = todoInput.value.trim();
  let same = tasks.some((t) => t.name.toLowerCase() === taskName.toLowerCase());

  if (taskName !== "") {
    const task = {
      id: Date.now(),
      name: taskName,
      completed: false,
    };

    if (same) {
      return alert("Name exist");
    }

    tasks.push(task);
    saveTask();
    renderTask();
  } else {
    alert("Please enter task!");
  }
}

function renderTask(data = tasks) {
  todoInput.value = "";

  taskHolder.innerHTML = data
    .map(
      (t) =>
        `<div class="add-task">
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
  } else if (e.target.classList.contains("edit-task")) {
    let changeName = prompt("Please enter new name:");

    if (changeName !== "" && changeName !== null) {
      tasks = tasks.map((t) => {
        if (t.id === id) {
          return { ...t, name: changeName };
        } else {
          return t;
        }
      });
    }
  } else if (e.target.classList.contains("text-task")) {
    tasks = tasks.map((t) => {
      if (t.id === id) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });
  }

  saveTask();
  renderTask();
});

searchInput.addEventListener("input", () => {
  let text = searchInput.value.trim().toLowerCase();

  let filtered = tasks.filter((s) =>
    s.name.trim().toLowerCase().includes(text),
  );
  renderTask(filtered);
});

addBtn.addEventListener("click", () => {
  addTask();
});
