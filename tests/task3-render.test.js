/**
 * Tarea 3 — Estado en memoria y render()
 * TC-008, TC-009, AC-003, AC-004, REQ-004, AC-006, REQ-NFR-002, AC-NFR-002
 */
import { JSDOM } from 'jsdom';

// Helper: crea un DOM mínimo con los elementos necesarios y carga todo.js
function createEnv() {
  const dom = new JSDOM(
    `<!doctype html>
    <html><body>
      <input id="task-input" type="text" />
      <button id="add-btn">Add</button>
      <ul id="task-list"></ul>
      <p id="empty-state"></p>
    </body></html>`,
    { runScripts: 'dangerously', resources: 'usable' }
  );
  const { window } = dom;
  const { document } = window;
  return { window, document };
}

// Importar el módulo JS directamente (no via DOM script tag)
// para poder probar las funciones exportadas
import { createTodoApp } from '../todo.js';

describe('Tarea 3 — Estado en memoria y render()', () => {
  let app, document;

  beforeEach(() => {
    const env = createEnv();
    document = env.document;
    app = createTodoApp(document);
  });

  test('TC-003a: estado inicial — tasks vacío, nextId=1, completionOrder=0', () => {
    expect(app.getState().tasks).toEqual([]);
    expect(app.getState().nextId).toBe(1);
    expect(app.getState().completionOrder).toBe(0);
  });

  test('TC-003b: render() inicial muestra #empty-state y oculta items', () => {
    app.render();
    const emptyState = document.getElementById('empty-state');
    expect(emptyState.classList.contains('hidden')).toBe(false);
    expect(document.getElementById('task-list').children.length).toBe(0);
  });

  test('TC-003c: render() con tareas oculta #empty-state', () => {
    app.getState().tasks.push(
      { id: 1, description: 'Tarea A', completed: false, completedOrder: null }
    );
    app.render();
    const emptyState = document.getElementById('empty-state');
    expect(emptyState.classList.contains('hidden')).toBe(true);
    expect(document.getElementById('task-list').children.length).toBe(1);
  });

  test('TC-003d: render() crea <li> con data-id, toggle, texto y delete por cada tarea', () => {
    app.getState().tasks.push(
      { id: 42, description: 'Mi tarea', completed: false, completedOrder: null }
    );
    app.render();
    const li = document.querySelector('#task-list li');
    expect(li).not.toBeNull();
    // data-id en el li o en algún elemento hijo
    const hasDataId =
      li.dataset.id === '42' ||
      !!li.querySelector('[data-id="42"]');
    expect(hasDataId).toBe(true);
    // texto de descripción
    expect(li.textContent).toContain('Mi tarea');
    // toggle (checkbox o botón con alguna clase)
    const toggle = li.querySelector('.task-toggle, input[type="checkbox"]');
    expect(toggle).not.toBeNull();
    // botón delete
    const del = li.querySelector('.task-delete, button[data-action="delete"]');
    expect(del).not.toBeNull();
  });

  test('TC-003e: render() aplica clase .completed a <li> de tareas completadas', () => {
    app.getState().tasks.push(
      { id: 1, description: 'Hecha', completed: true, completedOrder: 1 }
    );
    app.render();
    const li = document.querySelector('#task-list li');
    expect(li.classList.contains('completed')).toBe(true);
  });

  test('TC-008: tareas incompletas aparecen primero, en orden de inserción', () => {
    const state = app.getState();
    state.tasks.push({ id: 1, description: 'A', completed: false, completedOrder: null });
    state.tasks.push({ id: 2, description: 'B', completed: false, completedOrder: null });
    state.tasks.push({ id: 3, description: 'C', completed: false, completedOrder: null });
    app.render();
    const items = document.querySelectorAll('#task-list li');
    expect(items[0].textContent).toContain('A');
    expect(items[1].textContent).toContain('B');
    expect(items[2].textContent).toContain('C');
  });

  test('TC-009: tareas completadas aparecen al final, ordenadas por completedOrder asc', () => {
    const state = app.getState();
    state.tasks.push({ id: 1, description: 'Incompleta', completed: false, completedOrder: null });
    state.tasks.push({ id: 2, description: 'Completada segundo', completed: true, completedOrder: 2 });
    state.tasks.push({ id: 3, description: 'Completada primero', completed: true, completedOrder: 1 });
    app.render();
    const items = document.querySelectorAll('#task-list li');
    // primero la incompleta
    expect(items[0].textContent).toContain('Incompleta');
    // luego ordenadas por completedOrder
    expect(items[1].textContent).toContain('Completada primero');
    expect(items[2].textContent).toContain('Completada segundo');
  });

  test('REQ-NFR-002: render() es síncrona (no retorna Promise)', () => {
    const result = app.render();
    expect(result).not.toBeInstanceOf(Promise);
  });
});
