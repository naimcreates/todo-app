const api = 'http://localhost:5000/api/tasks';
const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');
const list = document.getElementById('taskList');

async function loadTasks() {
  const res = await fetch(api);
  const tasks = await res.json();
  list.innerHTML = '';
  tasks.forEach(t => {
    const li = document.createElement('li');
    li.className = t.completed ? 'completed' : '';
    li.innerHTML = `
      <span>${t.title}</span>
      <div>
        <button onclick="toggleTask('${t._id}', ${t.completed})">✔</button>
        <button onclick="deleteTask('${t._id}')">✖</button>
      </div>
    `;
    list.appendChild(li);
  });
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  await fetch(api, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: input.value })
  });
  input.value = '';
  loadTasks();
});

async function toggleTask(id, completed) {
  await fetch(`${api}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed: !completed })
  });
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${api}/${id}`, { method: 'DELETE' });
  loadTasks();
}

loadTasks();