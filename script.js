import { addTask, toggleTask, deleteTask, filterTasks } from './taskLogic.js';

const STORAGE_KEY = 'tarefa-em-dia-tasks';
const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const emptyState = document.querySelector('#empty-state');
const message = document.querySelector('#form-message');
const totalCount = document.querySelector('#total-count');
const pendingCount = document.querySelector('#pending-count');
const completedCount = document.querySelector('#completed-count');
const filterButtons = document.querySelectorAll('[data-filter]');

let tasks = loadTasks();
let currentFilter = 'all';

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  const visibleTasks = filterTasks(tasks, currentFilter);
  list.replaceChildren();

  visibleTasks.forEach(task => {
    const item = document.createElement('li');
    item.className = `task-item${task.completed ? ' completed' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-check';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', `Concluir ${task.title}`);
    checkbox.addEventListener('change', () => {
      tasks = toggleTask(tasks, task.id);
      saveTasks();
      render();
    });

    const title = document.createElement('span');
    title.className = 'task-title';
    title.textContent = task.title;

    item.append(checkbox, title);

    if (task.completed) {
      const status = document.createElement('span');
      status.className = 'task-status';
      status.textContent = 'Concluída';
      item.append(status);
    }

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-button';
    deleteButton.textContent = 'Excluir';
    deleteButton.setAttribute('aria-label', `Excluir ${task.title}`);
    deleteButton.addEventListener('click', () => {
      tasks = deleteTask(tasks, task.id);
      saveTasks();
      render();
    });

    item.append(deleteButton);
    list.append(item);
  });

  totalCount.textContent = tasks.length;
  pendingCount.textContent = tasks.filter(task => !task.completed).length;
  completedCount.textContent = tasks.filter(task => task.completed).length;
  emptyState.classList.toggle('hidden', visibleTasks.length > 0);

  filterButtons.forEach(button => {
    const selected = button.dataset.filter === currentFilter;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  try {
    tasks = addTask(tasks, input.value);
    saveTasks();
    input.value = '';
    message.textContent = '';
    render();
    input.focus();
  } catch (error) {
    message.textContent = error.message;
  }
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    render();
  });
});

render();
