import test from 'node:test';
import assert from 'node:assert/strict';
import { createTask, addTask, toggleTask, deleteTask, filterTasks } from '../taskLogic.js';

test('cria uma tarefa com título e status pendente', () => {
  const task = createTask('Estudar DevOps', 'id-1');
  assert.deepEqual(task, {
    id: 'id-1',
    title: 'Estudar DevOps',
    completed: false // true
  });
});

test('não permite criar tarefa com título vazio', () => {
  assert.throws(() => createTask('   ', 'id-2'), /descrição/);
});

test('adiciona uma tarefa sem alterar a lista original', () => {
  const original = [];
  const result = addTask(original, 'Fazer atividade', 'id-3');
  assert.equal(result.length, 1);
  assert.equal(original.length, 0);
});

test('altera o status de uma tarefa', () => {
  const tasks = [{ id: 'id-4', title: 'Ler', completed: false }];
  const result = toggleTask(tasks, 'id-4');
  assert.equal(result[0].completed, true);
});

test('remove somente a tarefa selecionada', () => {
  const tasks = [
    { id: 'a', title: 'A', completed: false },
    { id: 'b', title: 'B', completed: false }
  ];
  const result = deleteTask(tasks, 'a');
  assert.deepEqual(result.map(task => task.id), ['b']);
});

test('filtra tarefas pendentes e concluídas', () => {
  const tasks = [
    { id: 'a', title: 'A', completed: false },
    { id: 'b', title: 'B', completed: true }
  ];
  assert.equal(filterTasks(tasks, 'pending').length, 1);
  assert.equal(filterTasks(tasks, 'completed').length, 1);
  assert.equal(filterTasks(tasks, 'all').length, 2);
});
