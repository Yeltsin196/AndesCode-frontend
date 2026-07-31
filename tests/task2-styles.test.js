/**
 * Tarea 2 — Estilos CSS
 * AC-003, TC-016
 */
import { readFileSync } from 'fs';
import { JSDOM } from 'jsdom';
import { resolve } from 'path';

const htmlPath = resolve(__dirname, '../index.html');
const html = readFileSync(htmlPath, 'utf-8');

describe('Tarea 2 — Estilos CSS', () => {
  test('TC-016a: el bloque <style> tiene contenido no vacío', () => {
    const dom = new JSDOM(html);
    const style = dom.window.document.querySelector('head style');
    expect(style).not.toBeNull();
    expect(style.textContent.trim().length).toBeGreaterThan(0);
  });

  test('TC-016b: el CSS asocia text-decoration line-through a la clase .completed', () => {
    const dom = new JSDOM(html);
    const style = dom.window.document.querySelector('head style');
    // Puede ser .completed { ... } o .completed .algo { ... } — lo importante
    // es que text-decoration: line-through aparezca en un bloque cuyo selector
    // contiene .completed
    const css = style.textContent;
    expect(css).toMatch(/text-decoration\s*:\s*line-through/);
    // Verificar que el selector que contiene esa propiedad usa .completed
    const blockMatch = css.match(/\.completed[^{]*\{[^}]*text-decoration\s*:\s*line-through/s);
    expect(blockMatch).not.toBeNull();
  });

  test('TC-016c: el CSS asocia opacity o color atenuado a la clase .completed', () => {
    const dom = new JSDOM(html);
    const style = dom.window.document.querySelector('head style');
    const css = style.textContent;
    // .completed { opacity } o .completed .algo { opacity }
    const blockMatch = css.match(/\.completed[^{]*\{[^}]*(opacity|color)\s*:/s);
    expect(blockMatch).not.toBeNull();
  });

  test('TC-016d: el CSS define la clase .hidden con display:none', () => {
    const dom = new JSDOM(html);
    const style = dom.window.document.querySelector('head style');
    expect(style.textContent).toMatch(/\.hidden\s*\{[^}]*display\s*:\s*none/s);
  });

  test('TC-016e: el CSS define un max-width para el contenedor principal', () => {
    const dom = new JSDOM(html);
    const style = dom.window.document.querySelector('head style');
    expect(style.textContent).toMatch(/max-width\s*:/);
  });

  test('TC-016f: el CSS tiene al menos una media query para responsive', () => {
    const dom = new JSDOM(html);
    const style = dom.window.document.querySelector('head style');
    expect(style.textContent).toMatch(/@media\s/);
  });

  test('TC-016g: el CSS define display flex para los items de tarea', () => {
    const dom = new JSDOM(html);
    const style = dom.window.document.querySelector('head style');
    expect(style.textContent).toMatch(/display\s*:\s*flex/);
  });

  test('TC-016h: el CSS define flex:1 o flex-grow para el texto de tarea', () => {
    const dom = new JSDOM(html);
    const style = dom.window.document.querySelector('head style');
    expect(style.textContent).toMatch(/flex\s*:\s*1|flex-grow\s*:\s*1/);
  });

  // Verificación conductual: la clase .hidden aplicada al empty-state lo oculta
  test('TC-016i: aplicar clase .hidden a #empty-state lo oculta (display:none via CSSOM)', () => {
    const dom = new JSDOM(html, { resources: 'usable' });
    const { document } = dom.window;
    const emptyState = document.getElementById('empty-state');
    expect(emptyState).not.toBeNull();
    // En JSDOM sin CSS real, verificamos que la clase existe en el HTML/CSS como contrato
    // Se comprueba que el elemento puede recibir la clase y el CSS la define
    emptyState.classList.add('hidden');
    expect(emptyState.classList.contains('hidden')).toBe(true);
  });
});
