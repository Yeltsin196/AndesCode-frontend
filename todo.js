/**
 * todo.js — Lógica de la lista de tareas
 * Self-contained, sin dependencias externas.
 *
 * Exporta `createTodoApp(document)` para testing y también arranca
 * automáticamente en el browser al cargar el archivo (DOMContentLoaded).
 */

/**
 * Fábrica que crea una instancia de la aplicación de tareas sobre el
 * `document` recibido.  Permite testear con un JSDOM sin tocar el global.
 *
 * @param {Document} doc - El documento DOM sobre el que operar.
 * @returns {{ render, addTask, completeTask, deleteTask, getState }}
 */
export function createTodoApp(doc) {
  // ── Estado ──────────────────────────────────────────────────────────
  let tasks = [];
  let nextId = 1;
  let completionOrder = 0;

  // ── Referencias al DOM ──────────────────────────────────────────────
  const taskList   = doc.getElementById('task-list');
  const taskInput  = doc.getElementById('task-input');
  const addBtn     = doc.getElementById('add-btn');
  const emptyState = doc.getElementById('empty-state');

  // ── render() ────────────────────────────────────────────────────────
  function render() {
    // 1. Separar en dos grupos
    const incomplete = tasks.filter(t => !t.completed);          // orden de inserción
    const complete   = tasks
      .filter(t => t.completed)
      .sort((a, b) => a.completedOrder - b.completedOrder);      // asc por completedOrder

    // 2. Limpiar y reconstruir
    taskList.innerHTML = '';

    [...incomplete, ...complete].forEach(task => {
      const li = doc.createElement('li');
      li.dataset.id = task.id;
      if (task.completed) li.classList.add('completed');

      // Toggle (checkbox)
      const toggle = doc.createElement('input');
      toggle.type = 'checkbox';
      toggle.className = 'task-toggle';
      toggle.checked = task.completed;
      toggle.dataset.id = task.id;
      if (!task.completed) {
        toggle.addEventListener('click', () => completeTask(task.id));
      }

      // Texto
      const span = doc.createElement('span');
      span.className = 'task-text';
      span.textContent = task.description;

      // Botón delete
      const delBtn = doc.createElement('button');
      delBtn.className = 'task-delete';
      delBtn.dataset.id = task.id;
      delBtn.textContent = '×';
      delBtn.setAttribute('aria-label', 'Eliminar tarea');
      delBtn.addEventListener('click', () => deleteTask(task.id));

      li.appendChild(toggle);
      li.appendChild(span);
      li.appendChild(delBtn);
      taskList.appendChild(li);
    });

    // 3. Mostrar / ocultar empty-state
    if (tasks.length === 0) {
      emptyState.classList.remove('hidden');
    } else {
      emptyState.classList.add('hidden');
    }
  }

  // ── addTask() ────────────────────────────────────────────────────────
  function addTask() {
    const trimmed = taskInput.value.trim();
    if (!trimmed) return; // AC-002: input vacío → no hacer nada
    const task = {
      id: nextId++,
      description: trimmed,
      completed: false,
      completedOrder: null,
    };
    tasks.push(task);
    taskInput.value = '';
    render();
  }

  // ── completeTask(id) ─────────────────────────────────────────────────
  function completeTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return; // Guard: id inexistente
    task.completed = true;
    task.completedOrder = ++completionOrder;
    render();
  }

  // ── deleteTask(id) ───────────────────────────────────────────────────
  function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id); // Guard implícito
    render();
  }

  // ── getState() — solo para testing ──────────────────────────────────
  function getState() {
    return { tasks, nextId, completionOrder };
  }

  // ── Vincular eventos ─────────────────────────────────────────────────
  if (addBtn) {
    addBtn.addEventListener('click', addTask);
  }
  if (taskInput) {
    taskInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') addTask();
    });
  }

  return { render, addTask, completeTask, deleteTask, getState };
}

// ── Arranque automático en el browser ───────────────────────────────────
// El guard `typeof document !== 'undefined'` evita que esto corra en Node/
// vitest donde `document` no es el global real.
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    const app = createTodoApp(document);
    app.render();
  });
}
