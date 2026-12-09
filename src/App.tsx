import Player from "./components/Player";
import usePlayer from "./hooks/usePlayer";

function App() {
  const player1 = usePlayer("Player 1");
  const player2 = usePlayer("Player 2");

  const handleOnResetClick = () => {
    const confirmar = window.confirm(
      "¿Seguro que quieres reiniciar la vida de ambos jugadores a 20?"
    );
    if (!confirmar) return;

    player1.resetCounter();
    player2.resetCounter();
  };

  return (
    <main className="app">
      <h1>MTG Lifecounter</h1>
      <div className="players">
        <Player
          name={player1.name}
          counter={player1.counter}
          onIncreaseCounter={player1.increaseCounter}
          onDecreaseCounter={player1.decreaseCounter}
          onNameChange={player1.updateName}
        />
        <Player
          name={player2.name}
          counter={player2.counter}
          onIncreaseCounter={player2.increaseCounter}
          onDecreaseCounter={player2.decreaseCounter}
          onNameChange={player2.updateName}
        />
      </div>
      <button className="btn reset" onClick={handleOnResetClick}>
        Reset
      </button>
    </main>
  );
}

export default App;
