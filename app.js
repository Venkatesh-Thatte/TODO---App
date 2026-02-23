document.addEventListener('DOMContentLoaded', () => {
  const storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks = storedTasks; // Load tasks from localStorage
  updateTasksList();
  updateStats();
});

let tasks = [];
let editIndex = null; // To track which task is being edited
let wasTaskDeleted = false; // Flag to prevent confetti on deletion

const saveTasks = () => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};

const addTask = () => {
  const taskInput = document.getElementById("taskInput");
  const text = taskInput.value.trim();

  if (text) {
    if (editIndex !== null) {
      // Editing an existing task
      tasks[editIndex].text = text;
      editIndex = null;
    } else {
      // Adding a new task
      tasks.push({ text: text, completed: false });
    }

    wasTaskDeleted = false; // Reset delete flag
    updateTasksList();
    updateStats();
    saveTasks();
    taskInput.value = ""; // Clear input field
  }
};

const toggleTaskComplete = (index) => {
  wasTaskDeleted = false; // Reset delete flag when marking task complete
  tasks[index].completed = !tasks[index].completed;
  updateTasksList();
  updateStats();
  saveTasks();
};

const deleteTask = (index) => {
  wasTaskDeleted = true; // Set flag when deleting a task
  tasks.splice(index, 1);
  updateTasksList();
  updateStats();
  saveTasks();
  setTimeout(() => (wasTaskDeleted = false), 500); // Reset flag after a short delay
};

const editTask = (index) => {
  const taskInput = document.getElementById('taskInput');
  taskInput.value = tasks[index].text;
  taskInput.focus();
  editIndex = index;
};

const updateStats = () => {
  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const progressBar = document.getElementById('progress');
  
  // Avoid NaN when totalTasks is 0
  const progress = totalTasks ? (completedTasks / totalTasks) * 100 : 0;
  
  progressBar.style.width = `${progress}%`;
  document.getElementById('numbers').innerText = `${completedTasks} / ${totalTasks}`;

  // ✅ Confetti should only trigger when all tasks are completed, and it wasn't triggered by deletion
  if (totalTasks > 0 && completedTasks === totalTasks && !wasTaskDeleted) {
    blastConfetti();
  }
};

const updateTasksList = () => {
  const taskList = document.getElementById("task-list");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const listItem = document.createElement("li");
    listItem.innerHTML = `
      <div class='taskItem'>
      <div class='task ${task.completed ? "completed" : ""}'>
      <input type='checkbox' class='checkbox' ${task.completed ? "checked" : ""}/>
      <p>${task.text}</p>
      </div>
      <div class='icons'>
      <img src='./bin.png' alt='Delete task' onClick='deleteTask(${index})'/>
      <img src='./edit.png' alt='Edit task' onClick='editTask(${index})'/>
      </div>
      </div>
    `;
    listItem.querySelector('input[type="checkbox"]').addEventListener("change", () => toggleTaskComplete(index));
    taskList.appendChild(listItem);
  });
};

document.getElementById("newTask").addEventListener("click", function (e) {
  e.preventDefault();
  addTask();
});

const blastConfetti = () => {
  const count = 200,
    defaults = {
      origin: { y: 0.7 },
    };

  function fire(particleRatio, opts) {
    confetti(
      Object.assign({}, defaults, opts, {
        particleCount: Math.floor(count * particleRatio),
      })
    );
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
  });

  fire(0.2, {
    spread: 60,
  });

  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8,
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2,
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });
};
