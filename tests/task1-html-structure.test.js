/**
 * Tarea 1 — Estructura HTML base
 * TC-015, AC-NFR-001
 */
import { readFileSync } from 'fs';
import { JSDOM } from 'jsdom';
import { resolve } from 'path';

const htmlPath = resolve(__dirname, '../index.html');
const html = readFileSync(htmlPath, 'utf-8');
const dom = new JSDOM(html);
const { document } = dom.window;

describe('Tarea 1 — Estructura HTML base', () => {
  test('TC-015a: tiene charset UTF-8', () => {
    const meta = document.querySelector('meta[charset]');
    expect(meta).not.toBeNull();
    expect(meta.getAttribute('charset').toUpperCase()).toBe('UTF-8');
  });

  test('TC-015b: tiene viewport meta', () => {
    const meta = document.querySelector('meta[name="viewport"]');
    expect(meta).not.toBeNull();
    expect(meta.getAttribute('content')).toMatch(/width=device-width/);
  });

  test('TC-015c: tiene título', () => {
    const title = document.querySelector('title');
    expect(title).not.toBeNull();
    expect(title.textContent.trim().length).toBeGreaterThan(0);
  });

  test('TC-015d: tiene input#task-input con autofocus', () => {
    const input = document.querySelector('input#task-input');
    expect(input).not.toBeNull();
    expect(input.getAttribute('type')).toBe('text');
    expect(input.hasAttribute('autofocus')).toBe(true);
  });

  test('TC-015e: tiene button#add-btn con texto "Add"', () => {
    const btn = document.querySelector('button#add-btn');
    expect(btn).not.toBeNull();
    expect(btn.textContent.trim()).toBe('Add');
  });

  test('TC-015f: tiene ul#task-list vacío', () => {
    const ul = document.querySelector('ul#task-list');
    expect(ul).not.toBeNull();
    expect(ul.children.length).toBe(0);
  });

  test('TC-015g: tiene elemento con id="empty-state"', () => {
    const el = document.getElementById('empty-state');
    expect(el).not.toBeNull();
  });

  test('TC-015h: tiene un bloque <style> en el <head>', () => {
    const style = document.querySelector('head style');
    expect(style).not.toBeNull();
  });

  test('AC-NFR-001: no hay referencias a URLs externas (no cdn, no googleapis, no external src/href)', () => {
    // Buscar scripts con src externo
    const scripts = Array.from(document.querySelectorAll('script[src]'));
    const externalScripts = scripts.filter(s => /^https?:\/\//.test(s.getAttribute('src')));
    expect(externalScripts).toHaveLength(0);

    // Buscar links a hojas de estilo externas
    const links = Array.from(document.querySelectorAll('link[rel="stylesheet"]'));
    const externalLinks = links.filter(l => /^https?:\/\//.test(l.getAttribute('href')));
    expect(externalLinks).toHaveLength(0);

    // No debe haber imports de fuentes externas (Google Fonts, etc.)
    const allLinks = Array.from(document.querySelectorAll('link'));
    const externalFontLinks = allLinks.filter(l =>
      /^https?:\/\//.test(l.getAttribute('href') || '')
    );
    expect(externalFontLinks).toHaveLength(0);
  });
});
