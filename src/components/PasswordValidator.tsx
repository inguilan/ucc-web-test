    import { useState } from "react";

    export default function PasswordValidator() {
    const [password, setPassword] = useState("");
    const requirements = [
        { label: "Al menos 8 caracteres", test: (pw: string) => pw.length >= 8 },
        { label: "Contiene un número", test: (pw: string) => /\d/.test(pw) },
        { label: "Contiene una letra mayúscula", test: (pw: string) => /[A-Z]/.test(pw) },
    ];

    return (
        <div className="h-full w-full p-6">
        <h1 className="text-2xl font-bold mb-4">Validador de Contraseñas</h1>
        <input
            type="password"
            className="border rounded-lg p-2 w-full mb-4"
            placeholder="Escribe tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
        />
        <ul className="space-y-2">
            {requirements.map((req, index) => (
            <li
                key={index}
                className={`text-lg ${
                req.test(password) ? "text-green-500" : "text-red-500"
                }`}
            >
                {req.label}
            </li>
            ))}
        </ul>
        {requirements.every((req) => req.test(password)) && (
            <p className="text-green-500 mt-4">¡Contraseña válida!</p>
        )}
        </div>
    );
    }