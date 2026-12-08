// Regras do sistema separadas da interface para facilitar os testes automatizados.

export function createTask(title, id) {
  const cleanTitle = String(title ?? '').trim();

  if (!cleanTitle) {
    throw new Error('A tarefa precisa ter uma descrição.');
  }

  return {
    id: id ?? globalThis.crypto.randomUUID(),
    title: cleanTitle,
    completed: false //true
  };
}

export function addTask(tasks, title, id) {
  return [...tasks, createTask(title, id)];
}

export function toggleTask(tasks, id) {
  return tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
}

export function deleteTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}

export function filterTasks(tasks, filter) {
  if (filter === 'pending') return tasks.filter(task => !task.completed);
  if (filter === 'completed') return tasks.filter(task => task.completed);
  return [...tasks];
}
