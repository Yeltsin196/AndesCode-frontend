/**
 * Test: index.html — botón 'Hola' centrado con Tailwind CDN
 *
 * Valida todos los requisitos de la Tarea 1 sin dependencias externas:
 *   REQ-001 / AC-001 — layout centrado (h-screen w-screen flex items-center justify-center)
 *   REQ-002 / AC-002 — botón único con texto "Hola" y clases de estilo base
 *   REQ-003 / AC-003 — efecto hover (hover:bg-blue-700 transition-colors duration-150)
 *   REQ-004 / AC-004 — Tailwind CDN, sin CSS local ni pasos de build
 */

import fs from 'node:fs';
import assert from 'node:assert/strict';

const filePath = new URL('./index.html', import.meta.url).pathname;

let html;
try {
  html = fs.readFileSync(filePath, 'utf-8');
} catch (e) {
  console.error(`FAIL — No se pudo leer index.html: ${e.message}`);
  process.exit(1);
}

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✓  ${name}`);
    passed++;
  } catch (e) {
    console.error(`  ✗  ${name}`);
    console.error(`       ${e.message}`);
    failed++;
  }
}

console.log('\nindex.html — Tarea 1\n');

// ── Estructura HTML5 ──────────────────────────────────────────────────────────
test('Tiene <!DOCTYPE html>', () => {
  assert.match(html, /<!doctype\s+html>/i);
});

test('Tiene <html lang="es">', () => {
  assert.match(html, /<html[^>]+lang=["']es["']/i);
});

test('Tiene <meta charset="UTF-8">', () => {
  assert.match(html, /<meta[^>]+charset=["']UTF-8["']/i);
});

test('Tiene <meta name="viewport" con width=device-width, initial-scale=1', () => {
  assert.match(html, /<meta[^>]+name=["']viewport["'][^>]*content=["'][^"']*width=device-width[^"']*initial-scale=1[^"']*["']/i);
});

test('Tiene <title> con contenido', () => {
  assert.match(html, /<title>[^<]+<\/title>/i);
});

// ── REQ-004: Tailwind CDN, sin CSS local ──────────────────────────────────────
test('REQ-004 — Incluye script de https://cdn.tailwindcss.com', () => {
  assert.match(html, /<script[^>]+src=["']https:\/\/cdn\.tailwindcss\.com["']/i);
});

test('REQ-004 — No tiene <link rel="stylesheet"> de archivo local', () => {
  // Ninguna hoja de estilos local (.css); CDN externas no importan
  assert.doesNotMatch(html, /<link[^>]+rel=["']stylesheet["'][^>]+href=["'](?!https?:\/\/)[^"']+\.css["']/i);
});

test('REQ-004 — No tiene <script type="module"> (sin Vite/build)', () => {
  assert.doesNotMatch(html, /<script[^>]+type=["']module["']/i);
});

// ── REQ-001: Layout centrado ──────────────────────────────────────────────────
test('REQ-001 — body o wrapper tiene h-screen', () => {
  assert.match(html, /class=["'][^"']*h-screen[^"']*["']/);
});

test('REQ-001 — body o wrapper tiene w-screen', () => {
  assert.match(html, /class=["'][^"']*w-screen[^"']*["']/);
});

test('REQ-001 — body o wrapper tiene flex', () => {
  assert.match(html, /class=["'][^"']*\bflex\b[^"']*["']/);
});

test('REQ-001 — body o wrapper tiene items-center', () => {
  assert.match(html, /class=["'][^"']*items-center[^"']*["']/);
});

test('REQ-001 — body o wrapper tiene justify-center', () => {
  assert.match(html, /class=["'][^"']*justify-center[^"']*["']/);
});

// ── REQ-002: Botón con texto "Hola" ───────────────────────────────────────────
test('REQ-002 — Existe un <button> con texto "Hola"', () => {
  assert.match(html, /<button[^>]*>\s*Hola\s*<\/button>/i);
});

test('REQ-002 — Botón tiene bg-blue-600', () => {
  assert.match(html, /<button[^>]*class=["'][^"']*bg-blue-600[^"']*["']/);
});

test('REQ-002 — Botón tiene text-white', () => {
  assert.match(html, /<button[^>]*class=["'][^"']*text-white[^"']*["']/);
});

test('REQ-002 — Botón tiene rounded-lg', () => {
  assert.match(html, /<button[^>]*class=["'][^"']*rounded-lg[^"']*["']/);
});

test('REQ-002 — Botón tiene shadow-md', () => {
  assert.match(html, /<button[^>]*class=["'][^"']*shadow-md[^"']*["']/);
});

test('REQ-002 — Botón tiene px-6', () => {
  assert.match(html, /<button[^>]*class=["'][^"']*px-6[^"']*["']/);
});

test('REQ-002 — Botón tiene py-3', () => {
  assert.match(html, /<button[^>]*class=["'][^"']*py-3[^"']*["']/);
});

// ── REQ-003: Hover effect ─────────────────────────────────────────────────────
test('REQ-003 — Botón tiene hover:bg-blue-700', () => {
  assert.match(html, /<button[^>]*class=["'][^"']*hover:bg-blue-700[^"']*["']/);
});

test('REQ-003 — Botón tiene transition-colors', () => {
  assert.match(html, /<button[^>]*class=["'][^"']*transition-colors[^"']*["']/);
});

test('REQ-003 — Botón tiene duration-150', () => {
  assert.match(html, /<button[^>]*class=["'][^"']*duration-150[^"']*["']/);
});

// ── No hay otros elementos visibles extra ─────────────────────────────────────
test('No hay <img> en el body', () => {
  // Eliminar head para inspeccionar solo el body
  const body = html.replace(/<head[\s\S]*?<\/head>/i, '');
  assert.doesNotMatch(body, /<img\b/i);
});

test('No hay <input> ni otros controles interactivos', () => {
  const body = html.replace(/<head[\s\S]*?<\/head>/i, '');
  assert.doesNotMatch(body, /<input\b/i);
  assert.doesNotMatch(body, /<select\b/i);
  assert.doesNotMatch(body, /<textarea\b/i);
});

// ── Resumen ───────────────────────────────────────────────────────────────────
console.log(`\n${passed + failed} tests: ${passed} passed, ${failed} failed\n`);
if (failed > 0) process.exit(1);
