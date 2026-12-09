// Lógica de los puntos de vida. Funciona en el navegador y en Node.js (pruebas).
(function (global) {
  const VIDA_INICIAL = 20;

  function sumar(vida) {
    return vida + 1;
  }

  function restar(vida) {
    // La vida nunca puede ser menor a cero
    return Math.max(0, vida - 1);
  }

  function reiniciar() {
    return VIDA_INICIAL;
  }

  const Vida = { VIDA_INICIAL, sumar, restar, reiniciar };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Vida;
  } else {
    global.Vida = Vida;
  }
})(this);
