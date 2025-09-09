import { useState, useEffect } from "react";

export default function ClickCounter() {
  const [count, setCount] = useState(0);

  // On mount, read saved value from localStorage and update state
  useEffect(() => {
    try {
      const savedCount = localStorage.getItem('clickCount');
      if (savedCount !== null) {
        const parsed = parseInt(savedCount, 10);
        if (!Number.isNaN(parsed)) setCount(parsed);
      }
    } catch (e) {
      // ignore localStorage errors in non-browser environments
    }
  }, []);

  // Persist count to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('clickCount', count.toString());
    } catch (e) {
      // ignore write errors
    }
  }, [count]);

  return (
    <div className="h-full w-full p-6">
      <h1 className="text-2xl font-bold mb-4">Contador de Clics</h1>
      <p className="text-lg mb-4">Has hecho clic {count} veces.</p>
      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
      >
        Incrementar
      </button>
    </div>
  );
}