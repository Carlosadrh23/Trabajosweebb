const test = require('node:test');
const assert = require('node:assert');
const Vida = require('../public/vida.js');

test('la vida inicial es 20', () => {
  assert.strictEqual(Vida.VIDA_INICIAL, 20);
});

test('sumar agrega 1 punto', () => {
  assert.strictEqual(Vida.sumar(20), 21);
});

test('restar quita 1 punto', () => {
  assert.strictEqual(Vida.restar(20), 19);
});

test('la vida no puede ser menor a cero', () => {
  assert.strictEqual(Vida.restar(0), 0);
  assert.strictEqual(Vida.restar(1), 0);
});

test('reiniciar regresa la vida a 20', () => {
  assert.strictEqual(Vida.reiniciar(), 20);
});
