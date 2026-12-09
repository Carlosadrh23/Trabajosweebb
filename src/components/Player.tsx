interface PlayerProps {
  name: string;
  counter: number;
  onIncreaseCounter: () => void;
  onDecreaseCounter: () => void;
  onNameChange: (name: string) => void;
}

function Player({
  name,
  counter,
  onDecreaseCounter,
  onIncreaseCounter,
  onNameChange,
}: PlayerProps) {
  return (
    <div className="player">
      <input
        className="player-name"
        type="text"
        value={name}
        onChange={(event) => onNameChange(event.target.value)}
        aria-label="Nombre del jugador"
        placeholder="Nombre del jugador"
      />
      <h2>
        {name}: {counter}
      </h2>
      <div className="player-buttons">
        <button className="btn restar" onClick={onDecreaseCounter}>
          -
        </button>
        <button className="btn sumar" onClick={onIncreaseCounter}>
          +
        </button>
      </div>
    </div>
  );
}

export default Player;
