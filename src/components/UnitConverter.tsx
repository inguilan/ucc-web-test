import { useState } from "react";

export default function UnitConverter() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  const convertToFahrenheit = () => {
    const c = parseFloat(celsius);
    if (!isNaN(c)) {
      setFahrenheit((c * 1.8 + 32).toFixed(2));
    }
  };

  return (
    <div className="h-full w-full p-6">
      <h1 className="text-2xl font-bold mb-4">Conversor de Unidades</h1>
      <div className="flex gap-4 mb-4">
        <input
          type="number"
          placeholder="Celsius"
          value={celsius}
          onChange={(e) => setCelsius(e.target.value)}
          className="border rounded-lg p-2 w-32"
        />
        <button
          onClick={convertToFahrenheit}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Convertir
        </button>
        <input
          type="text"
          placeholder="Fahrenheit"
          value={fahrenheit}
          readOnly
          className="border rounded-lg p-2 w-32"
        />
      </div>
    </div>
  );
}