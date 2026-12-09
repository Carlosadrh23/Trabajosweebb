// Estado de la partida
const jugadores = {
  jugador1: Vida.VIDA_INICIAL,
  jugador2: Vida.VIDA_INICIAL,
};

function mostrar(id) {
  document.getElementById(`vida-${id}`).textContent = jugadores[id];
}

function actualizar(id, operacion) {
  jugadores[id] = operacion(jugadores[id]);
  mostrar(id);
}

['jugador1', 'jugador2'].forEach((id) => {
  document.getElementById(`sumar-${id}`)
    .addEventListener('click', () => actualizar(id, Vida.sumar));
  document.getElementById(`restar-${id}`)
    .addEventListener('click', () => actualizar(id, Vida.restar));
  mostrar(id);
});

document.getElementById('reiniciar').addEventListener('click', () => {
  // Confirmación antes de reiniciar
  const confirmar = window.confirm('¿Seguro que quieres reiniciar la vida de ambos jugadores a 20?');
  if (!confirmar) return;

  jugadores.jugador1 = Vida.reiniciar();
  jugadores.jugador2 = Vida.reiniciar();
  mostrar('jugador1');
  mostrar('jugador2');
  alert('La vida de los jugadores se reinició a 20.');
});
