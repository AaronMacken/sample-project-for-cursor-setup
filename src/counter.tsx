import { useState } from 'react';

export const Counter = () => {
  const [count, setCount] = useState<number>(0);

  const handleIncrement = (): void => {
    setCount((prevCount) => prevCount + 1);
  };

  const handleDecrement = (): void => {
    setCount((prevCount) => prevCount - 1);
  };

  const handleReset = (): void => {
    setCount(0);
  };

  return (
    <div className="flex flex-col items-center gap-4 rounded-lg border border-gray-300 bg-white p-6 shadow-md">
      <h2 className="text-2xl font-bold text-gray-800">Counter</h2>
      <div className="text-4xl font-semibold text-blue-600">{count}</div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleDecrement}
          className="rounded bg-red-500 px-4 py-2 text-white transition-colors hover:bg-red-600"
        >
          Decrement
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="rounded bg-gray-500 px-4 py-2 text-white transition-colors hover:bg-gray-600"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={handleIncrement}
          className="rounded bg-green-500 px-4 py-2 text-white transition-colors hover:bg-green-600"
        >
          Increment
        </button>
      </div>
    </div>
  );
};
