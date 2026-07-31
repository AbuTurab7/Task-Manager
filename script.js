const viewPipelineBtn = document.querySelector("#pipeline-show-container");
const themeBtn = document.querySelector("#dark-mode-container");
const mainContainer = document.querySelector("#container");
const pipelineContainer = document.querySelector("#pipeline-section");
const closePipelineBtn = document.querySelector("#pipeline-close-btn");
const input = document.querySelector("input");
const category = document.querySelector("#category-dropdown");
const addBtn = document.querySelector("#add-task-btn");
const mainSection = document.querySelector("#main-section");
const tasksContainer = document.querySelector("#tasks-container");
const filterContainer = document.querySelector("#filter-container");
let theme = localStorage.getItem("theme") || "light";

// Definition:
// Event propagation is feature of js that shows how an event travels in document object model (DOM) when an event like click occurs.
// In simple words it shows the direction of event travels.

// Diffrence:
// In Event bubbling direction of event is from target element to root.
// In Event capturing direction of event is from root to target element.
// In bubling child handlers execute before parent handlers.
// On the other hand in capturing parent handlers execute before child handlers.
// Event bubling is on by default and capturing has to set explicitly using (capture : true).

// Event Propagation demonstration: Grandparent (tasks container)
// Bubbling : executes last, after parent and child.
tasksContainer.addEventListener("click", () => {
  console.log("Bubbling -> Grandparent (tasksContainer)");
});

// Capturing : executes first, before parent and child.
tasksContainer.addEventListener(
  "click",
  () => {
    console.log("Capturing -> Grandparent (tasksContainer)");
  },
  true,
); // capture = true

function loadData() {
  let savedData = localStorage.getItem("data");
  if (savedData?.includes("li")) {
    mainSection.style.display = "flex";
    tasksContainer.innerHTML = savedData;
  } else {
    mainSection.style.display = "none";
  }
}

function setData() {
  localStorage.setItem("data", tasksContainer.innerHTML);
  mainSection.style.display = tasksContainer.children.length ? "flex" : "none";
}

function applyTheme(currentTheme) {
  document.documentElement.dataset.theme = currentTheme;
  localStorage.setItem("theme", currentTheme);
}

function createTask(value, category) {
  let task = document.createElement("li");
  task.classList.add("task");
  task.classList.add(category);
  task.dataset.category = category;
  task.dataset.id = Date.now();
  task.dataset.status = "inComplete";
  task.innerHTML = `<div class="task-text-container">
                <div class="task-check-container"><i class="fa-solid fa-check tick"></i></div>
                <p class="task-text">${value}</p>
              </div>
              <div class="task-category-container" data-category=${category}>
                <i class="fa-solid fa-circle"></i>
                <p class="task-category">${category}</p>
              </div>
              <div class="task-btn-container">
                <div class="task-edit-btn-container"><i class="fa-solid fa-pencil task-edit-btn"></i></div>
                <div class="task-delete-btn-container">
                  <i class="fa-regular fa-trash-can task-delete-btn"></i>
                </div>
              </div>`;
  tasksContainer.append(task);

  // Event propagation demonstration: Parent (task)
  task.addEventListener("click", () => {
    console.log("Bubbling -> Parent (task)");
  });
  task.addEventListener(
    "click",
    () => {
      console.log("Capturing -> Parent (task)");
    },
    true,
  ); // capture = true

  // Event propagation demonstration: Child (delete button)
  const deleteBtnContainer = task.querySelector(".task-delete-btn-container");
  deleteBtnContainer.addEventListener("click", () => {
    console.log("Bubbling -> Child (delete button)");
  });
  deleteBtnContainer.addEventListener(
    "click",
    () => {
      console.log("Capturing -> Child (delete button)");
    },
    true,
  ); // capture = true
  applyFilter(
    tasksContainer.querySelectorAll(".task"),
    "All",
    filterContainer.querySelector(".All"),
  );

  setData();
}

function checkTask(task) {
  let taskCheck = task.querySelector(".task-check-container");
  let tick = taskCheck.querySelector(".tick");
  let taskText = task.querySelector(".task-text");
  let isChecked = task.dataset.status === "completed" ? true : false;
  taskCheck.classList.toggle("checked", !isChecked);
  tick.style.display = isChecked ? "none" : "block";
  taskText.style.textDecoration = isChecked ? "none" : "line-through";
  task.dataset.status = isChecked ? "inComplete" : "completed";
  setData();
}

let editingTask = null;
function editTask(task) {
  input.value = task.querySelector(".task-text").textContent;
  category.value = task.querySelector(".task-category").textContent;
  editingTask = task;
}

function deleteTask(task) {
  task.remove();
  setData();
}

function applyFilter(tasks, category, activeFilter) {
  console.log(category);
  console.log(activeFilter);

  let filters = filterContainer.querySelectorAll(".filter");

  filters.forEach((filter) => {
    filter.classList.remove("active-filter");
  });

  activeFilter.classList.add("active-filter");

  let taskArray = [...tasks];
  taskArray.forEach((t) => {
    t.style.display = "flex";
  });

  if (category === "All") {
    return;
  }

  let newTaskArray = taskArray.filter(
    (task) => !task.classList.contains(category),
  );
  newTaskArray.forEach((t) => {
    t.style.display = "none";
  });
}

loadData();
applyTheme(theme);

themeBtn.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme;
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

viewPipelineBtn.addEventListener("click", () => {
  mainContainer.style.display = "none";
  pipelineContainer.style.display = "flex";
});
closePipelineBtn.addEventListener("click", () => {
  mainContainer.style.display = "flex";
  pipelineContainer.style.display = "none";
});

addBtn.addEventListener("click", () => {
  // .value is the live DOM property , shows whatever the user has just typed in input.
  // .value updates dynamically as the user types.
  console.log(input.value);
  // .getAttribute("value") is the original value attribute given in html.
  // .getAttribute("value") shows the value attribute exactly as it was written in html input tag.
  // .getAttribute("value") has static value , which does not change in real time and stays contant.
  console.log(input.getAttribute("value"));
  // We use .value instead of .getAttribute("value") to read what the user has typed, since .value shows the live input.
  // Logging .value will print whatever the user has typed,
  // while .getAttribute("value") will print an empty string as the value attribute is set to empty string in html.

  if (input.value.trim() === "") {
    alert("Please write something first!");
    return;
  } else if (category.value === "") {
    alert("Select a category.");
    return;
  } else if (editingTask) {
    editingTask.className = `task ${category.value}`;
    editingTask.dataset.category = category.value;
    editingTask.querySelector(".task-text").textContent = input.value;
    editingTask.querySelector(".task-category").textContent = category.value;
    editingTask.querySelector(".task-category-container").dataset.category =
      category.value;
    editingTask = null;
    applyFilter(
      tasksContainer.querySelectorAll(".task"),
      "All",
      filterContainer.querySelector(".All"),
    );
    setData();
  } else {
    createTask(input.value, category.value);
  }
  input.value = "";
  category.value = "";
});

tasksContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("task-delete-btn")) {
    deleteTask(e.target.closest(".task"));
  } else if (e.target.classList.contains("task-edit-btn")) {
    editTask(e.target.closest(".task"));
  } else if (e.target.closest(".task-check-container")) {
    checkTask(e.target.closest(".task"));
  }
});

filterContainer.addEventListener("click", (e) => {
  let activeFilter = e.target.closest("[data-category]");
  if (!activeFilter) {
    return;
  }

  applyFilter(
    tasksContainer.querySelectorAll(".task"),
    activeFilter.dataset.category,
    activeFilter,
  );
});
