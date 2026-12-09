import { useState } from "react";

const DEFAULT_COUNTER = 20;

const usePlayer = (defaultName: string = "Player") => {
  const [name, setName] = useState(defaultName);
  const [counter, setCounter] = useState(DEFAULT_COUNTER);

  const increaseCounter = () => {
    setCounter((prevCounter) => prevCounter + 1);
  };

  const decreaseCounter = () => {
    setCounter((prevCounter) => {
      if (prevCounter <= 0) {
        return 0;
      }
      return prevCounter - 1;
    });
  };

  const resetCounter = () => {
    setCounter(DEFAULT_COUNTER);
  };

  const updateName = (newName: string) => {
    setName(newName);
  };

  return {
    name,
    counter,
    increaseCounter,
    decreaseCounter,
    resetCounter,
    updateName,
  };
};

export default usePlayer;
