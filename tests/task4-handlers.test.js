/**
 * Tarea 4 — Handlers addTask, completeTask, deleteTask
 * AC-001, AC-002, AC-003, AC-004, AC-005, AC-006
 * TC-001..TC-012
 */
import { JSDOM } from 'jsdom';
import { createTodoApp } from '../todo.js';

function createEnv() {
  const dom = new JSDOM(
    `<!doctype html>
    <html><body>
      <input id="task-input" type="text" />
      <button id="add-btn">Add</button>
      <ul id="task-list"></ul>
      <p id="empty-state"></p>
    </body></html>`,
    { runScripts: 'dangerously' }
  );
  const { document } = dom.window;
  return document;
}

describe('Tarea 4 — addTask()', () => {
  let app, doc;

  beforeEach(() => {
    doc = createEnv();
    app = createTodoApp(doc);
    app.render();
  });

  // TC-001: agregar tarea válida crea un <li> en la lista
  test('TC-001: agregar tarea válida → aparece en la lista', () => {
    doc.getElementById('task-input').value = 'Comprar leche';
    app.addTask();
    const items = doc.querySelectorAll('#task-list li');
    expect(items.length).toBe(1);
    expect(items[0].textContent).toContain('Comprar leche');
  });

  // TC-002: agregar tarea válida limpia el input
  test('TC-002: agregar tarea válida → limpia el input', () => {
    doc.getElementById('task-input').value = 'Tarea nueva';
    app.addTask();
    expect(doc.getElementById('task-input').value).toBe('');
  });

  // TC-003: input vacío → no se agrega tarea
  test('TC-003: input vacío (sin texto) → no agrega tarea', () => {
    doc.getElementById('task-input').value = '';
    app.addTask();
    expect(app.getState().tasks.length).toBe(0);
  });

  // TC-004: input solo espacios → se hace trim y no se agrega
  test('TC-004: input solo espacios → no agrega tarea (trim)', () => {
    doc.getElementById('task-input').value = '   ';
    app.addTask();
    expect(app.getState().tasks.length).toBe(0);
  });

  // TC-005: AC-002: input vacío → NO limpiar el input (no cambia su valor)
  test('TC-005 / AC-002: input vacío → no se toca el valor del input', () => {
    doc.getElementById('task-input').value = '';
    app.addTask();
    // el input permanece igual (vacío), no se reasigna
    expect(doc.getElementById('task-input').value).toBe('');
  });

  // AC-001: descripción guardada con trim
  test('AC-001: la descripción se guarda con trim aplicado', () => {
    doc.getElementById('task-input').value = '  Tarea con espacios  ';
    app.addTask();
    expect(app.getState().tasks[0].description).toBe('Tarea con espacios');
  });

  // IDs auto-incrementales
  test('nextId auto-incremental', () => {
    doc.getElementById('task-input').value = 'Primera';
    app.addTask();
    doc.getElementById('task-input').value = 'Segunda';
    app.addTask();
    const [t1, t2] = app.getState().tasks;
    expect(t1.id).toBe(1);
    expect(t2.id).toBe(2);
  });

  // Evento click en add-btn dispara addTask
  test('click en #add-btn agrega la tarea', () => {
    doc.getElementById('task-input').value = 'Vía click';
    doc.getElementById('add-btn').click();
    expect(doc.querySelectorAll('#task-list li').length).toBe(1);
  });

  // Evento keydown Enter en task-input dispara addTask
  test('Enter en #task-input agrega la tarea', () => {
    const input = doc.getElementById('task-input');
    input.value = 'Vía Enter';
    const event = new doc.defaultView.KeyboardEvent('keydown', { key: 'Enter', bubbles: true });
    input.dispatchEvent(event);
    expect(doc.querySelectorAll('#task-list li').length).toBe(1);
  });
});

describe('Tarea 4 — completeTask(id)', () => {
  let app, doc;

  beforeEach(() => {
    doc = createEnv();
    app = createTodoApp(doc);
    // Cargar una tarea directamente en el estado
    doc.getElementById('task-input').value = 'Tarea A';
    app.addTask();
  });

  // TC-006: marcar tarea como completada
  test('TC-006: completeTask(id) pone completed=true y asigna completedOrder', () => {
    const { tasks } = app.getState();
    const id = tasks[0].id;
    app.completeTask(id);
    const task = app.getState().tasks.find(t => t.id === id);
    expect(task.completed).toBe(true);
    expect(task.completedOrder).toBe(1);
  });

  // TC-007: la tarea completada aparece con clase .completed en el DOM
  test('TC-007: tarea completada tiene clase .completed en el <li>', () => {
    const id = app.getState().tasks[0].id;
    app.completeTask(id);
    const li = doc.querySelector(`#task-list li[data-id="${id}"]`);
    expect(li).not.toBeNull();
    expect(li.classList.contains('completed')).toBe(true);
  });

  // AC-003: tarea completada tiene text-decoration class
  test('AC-003: el <li> completado lleva la clase .completed', () => {
    const id = app.getState().tasks[0].id;
    app.completeTask(id);
    const li = doc.querySelector('#task-list li');
    expect(li.classList.contains('completed')).toBe(true);
  });

  // AC-004: orden de completado correcto con múltiples tareas
  test('AC-004: completedOrder se asigna en orden de completado (múltiples)', () => {
    doc.getElementById('task-input').value = 'Tarea B';
    app.addTask();
    const [t1, t2] = app.getState().tasks;
    app.completeTask(t2.id); // completa B primero
    app.completeTask(t1.id); // luego A
    const updatedT2 = app.getState().tasks.find(t => t.id === t2.id);
    const updatedT1 = app.getState().tasks.find(t => t.id === t1.id);
    expect(updatedT2.completedOrder).toBe(1);
    expect(updatedT1.completedOrder).toBe(2);
  });

  // Guard: completeTask con id inexistente no lanza error
  test('Guard: completeTask con id inexistente no lanza error', () => {
    expect(() => app.completeTask(9999)).not.toThrow();
    // el estado no cambia
    expect(app.getState().tasks.every(t => !t.completed)).toBe(true);
  });

  // Toggle click en el DOM dispara completeTask
  test('click en toggle del <li> completa la tarea vía DOM', () => {
    const id = app.getState().tasks[0].id;
    const toggle = doc.querySelector(`#task-list li[data-id="${id}"] .task-toggle`);
    expect(toggle).not.toBeNull();
    toggle.click();
    const task = app.getState().tasks.find(t => t.id === id);
    expect(task.completed).toBe(true);
  });
});

describe('Tarea 4 — deleteTask(id)', () => {
  let app, doc;

  beforeEach(() => {
    doc = createEnv();
    app = createTodoApp(doc);
    doc.getElementById('task-input').value = 'Tarea para borrar';
    app.addTask();
  });

  // TC-010: eliminar tarea existente la quita del array y del DOM
  test('TC-010: deleteTask(id) elimina la tarea del estado', () => {
    const id = app.getState().tasks[0].id;
    app.deleteTask(id);
    expect(app.getState().tasks.length).toBe(0);
  });

  // TC-011: el DOM se actualiza (el <li> desaparece)
  test('TC-011: tras deleteTask el <li> desaparece del DOM', () => {
    const id = app.getState().tasks[0].id;
    app.deleteTask(id);
    expect(doc.querySelectorAll('#task-list li').length).toBe(0);
  });

  // TC-012: eliminar tarea cuando id no existe no lanza error y no altera el estado
  test('TC-012: deleteTask con id inexistente no lanza error y no altera el array', () => {
    expect(() => app.deleteTask(9999)).not.toThrow();
    expect(app.getState().tasks.length).toBe(1); // la tarea original sigue
  });

  // AC-005: el botón delete en el DOM elimina la tarea
  test('AC-005: click en botón .task-delete elimina la tarea', () => {
    const id = app.getState().tasks[0].id;
    const delBtn = doc.querySelector(`#task-list li[data-id="${id}"] .task-delete`);
    expect(delBtn).not.toBeNull();
    delBtn.click();
    expect(app.getState().tasks.length).toBe(0);
  });

  // AC-006: tras eliminar la última tarea, el empty-state vuelve a ser visible
  test('AC-006: empty-state se muestra después de eliminar la última tarea', () => {
    const id = app.getState().tasks[0].id;
    app.deleteTask(id);
    const emptyState = doc.getElementById('empty-state');
    expect(emptyState.classList.contains('hidden')).toBe(false);
  });
});
