let currentUser = null;

// Get elements
const loginCard = document.getElementById('loginCard');
const registerCard = document.getElementById('registerCard');
const dashCard = document.getElementById('dashCard');

// Navigation Toggles
document.getElementById('toRegister').addEventListener('click', (e) => {
  e.preventDefault();
  loginCard.classList.add('hidden');
  registerCard.classList.remove('hidden');
});

document.getElementById('toLogin').addEventListener('click', (e) => {
  e.preventDefault();
  registerCard.classList.add('hidden');
  loginCard.classList.remove('hidden');
});

// REGISTER FUNCTION
document.getElementById('registerBtn').addEventListener('click', () => {
  let user = document.getElementById('regUser').value.trim();
  let pass = document.getElementById('regPass').value.trim();

  if (user === '' || pass === '') {
    alert("Please enter both username and password.");
    return;
  }

  let users = JSON.parse(localStorage.getItem('my_app_users') || '{}');

  if (users[user]) {
    alert("Username already taken! Choose another.");
    return;
  }

  users[user] = pass;
  localStorage.setItem('my_app_users', JSON.stringify(users));

  alert("Registration successful! You can now log in.");

  document.getElementById('regUser').value = '';
  document.getElementById('regPass').value = '';
  registerCard.classList.add('hidden');
  loginCard.classList.remove('hidden');
});

// LOGIN FUNCTION
document.getElementById('loginBtn').addEventListener('click', () => {
  let user = document.getElementById('loginUser').value.trim();
  let pass = document.getElementById('loginPass').value.trim();

  let users = JSON.parse(localStorage.getItem('my_app_users') || '{}');

  if (users[user] && users[user] === pass) {
    currentUser = user;
    document.getElementById('loginUser').value = '';
    document.getElementById('loginPass').value = '';
    
    loginCard.classList.add('hidden');
    dashCard.classList.remove('hidden');
    document.getElementById('welcomeText').innerText = `Hello, ${currentUser}`;
    
    renderTasks();
  } else {
    alert("Invalid username or password!");
  }
});

// LOGOUT FUNCTION
document.getElementById('logoutBtn').addEventListener('click', () => {
  currentUser = null;
  dashCard.classList.add('hidden');
  loginCard.classList.remove('hidden');
});

// LOCAL STORAGE TASK HELPERS
function getTasks() {
  return JSON.parse(localStorage.getItem(`tasks_${currentUser}`) || '[]');
}

function saveTasks(tasks) {
  localStorage.setItem(`tasks_${currentUser}`, JSON.stringify(tasks));
}

// DISPLAY TASKS IN FULL TAB GRID
function renderTasks() {
  let list = document.getElementById('taskList');
  let tasks = getTasks();
  list.innerHTML = '';

  if (tasks.length === 0) {
    list.innerHTML = `<div class="empty-msg">No tasks found. Add a task to get started!</div>`;
    return;
  }

  tasks.forEach((task, index) => {
    let card = document.createElement('div');
    card.className = 'task-card';
    card.innerHTML = `
      <span>${task}</span>
      <div class="actions">
        <button onclick="editTask(${index})">Edit</button>
        <button onclick="deleteTask(${index})" style="color: #fca5a5;">Delete</button>
      </div>
    `;
    list.appendChild(card);
  });
}

// ADD TASK
document.getElementById('addTaskBtn').addEventListener('click', () => {
  let input = document.getElementById('taskInput');
  let text = input.value.trim();
  if (text === '') return;

  let tasks = getTasks();
  tasks.push(text);
  saveTasks(tasks);

  input.value = '';
  renderTasks();
});

// DELETE TASK
function deleteTask(index) {
  let tasks = getTasks();
  tasks.splice(index, 1);
  saveTasks(tasks);
  renderTasks();
}

// EDIT TASK
function editTask(index) {
  let tasks = getTasks();
  let updated = prompt("Edit task:", tasks[index]);
  if (updated !== null && updated.trim() !== '') {
    tasks[index] = updated.trim();
    saveTasks(tasks);
    renderTasks();
  }
}