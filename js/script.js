// class ToDo {
//   constructor(storageTask = "tasks") {
//     this.inputField = document.querySelector("#todo-input");
//     this.submitBtn = document.querySelector(".add-btn");
//     this.tasksField = document.querySelector(".task-container");
//     this.searchField = document.querySelector(".search");
//     this.storageTask = storageTask;
//     this.taskList = this.getTask();
//     this.renderTask();
//     this.start();
//   }

//   getTask() {
//     return JSON.parse(localStorage.getItem(this.storageTask)) || [];
//   }

//   saveTask() {
//     localStorage.setItem(this.storageTask, JSON.stringify(this.taskList));
//   }

//   tasksAdd() {
//     const taskName = this.inputField.value.trim();
//     if (!taskName) return alert("Unesite text");

//     const task = {
//       id: Date.now().toString(),
//       name: taskName,
//       completed: false,
//     };

//     this.taskList.push(task);
//     this.saveTask();
//     this.inputField.value = "";
//     this.renderTask();
//   }

//   renderTask(list = this.taskList) {
//     if (!this.tasksField) return;

//     this.tasksField.innerHTML = "";

//     list.forEach((task) => {
//       this.tasksField.innerHTML += `
//         <div class="add-task">
//             <p class="name">${task.name}</p>
//             <button data-delete="${task.id}" class="delete">Delete</button>
//         </div>
//     `;
//     });

//     this.deleteTask();
//   }

//   deleteTask() {
//     const deleteBtn = document.querySelectorAll(".delete");

//     deleteBtn.forEach((btn) => {
//       btn.addEventListener("click", () => {
//         const id = btn.getAttribute("data-delete");
//         this.taskList = this.taskList.filter((t) => t.id !== id);
//         this.saveTask();
//         this.renderTask();
//         if (this.searchField.value.trim() !== "") {
//           this.searchTask();
//         } else {
//           this.renderTask();
//         }
//       });
//     });
//   }

//   searchTask() {
//     const text = this.searchField.value.trim().toLowerCase();

//     const filteredTask = this.taskList.filter((task) => {
//       return task.name.toLowerCase().includes(text);
//     });
//     this.renderTask(filteredTask);
//   }

//   start() {
//     this.submitBtn.addEventListener("click", () => {
//       this.tasksAdd();
//     });
//     this.searchField.addEventListener("input", () => {
//       this.searchTask();
//     });
//   }
// }

// const todo = new ToDo();
