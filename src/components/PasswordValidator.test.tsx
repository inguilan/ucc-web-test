import { render, screen, fireEvent } from '@testing-library/react';
import PasswordValidator from './PasswordValidator';

describe('PasswordValidator', () => {
  test('muestra los requisitos de la contraseña correctamente', () => {
    render(<PasswordValidator />);

    // Asegurarse de que los requisitos estén en el documento
    expect(screen.getByText("Al menos 8 caracteres")).toBeInTheDocument();
    expect(screen.getByText("Contiene un número")).toBeInTheDocument();
    expect(screen.getByText("Contiene una letra mayúscula")).toBeInTheDocument();
  });

  test('cambia el color de los requisitos según la contraseña ingresada', () => {
    render(<PasswordValidator />);

    const input = screen.getByPlaceholderText("Escribe tu contraseña");

    // Ingresar una contraseña que no cumpla con los requisitos
    fireEvent.change(input, { target: { value: "pass" } });

    expect(screen.getByText("Al menos 8 caracteres")).toHaveClass("text-red-500");
    expect(screen.getByText("Contiene un número")).toHaveClass("text-red-500");
    expect(screen.getByText("Contiene una letra mayúscula")).toHaveClass("text-red-500");

    // Ingresar una contraseña que cumpla con todos los requisitos
    fireEvent.change(input, { target: { value: "Password1" } });

    expect(screen.getByText("Al menos 8 caracteres")).toHaveClass("text-green-500");
    expect(screen.getByText("Contiene un número")).toHaveClass("text-green-500");
    expect(screen.getByText("Contiene una letra mayúscula")).toHaveClass("text-green-500");
  });

  test('muestra el mensaje de "¡Contraseña válida!" cuando se cumple con todos los requisitos', () => {
    render(<PasswordValidator />);

    const input = screen.getByPlaceholderText("Escribe tu contraseña");

    // Ingresar una contraseña que no cumple con los requisitos
    fireEvent.change(input, { target: { value: "pass" } });

    expect(screen.queryByText("¡Contraseña válida!")).not.toBeInTheDocument();

    // Ingresar una contraseña válida
    fireEvent.change(input, { target: { value: "Password1" } });

    expect(screen.getByText("¡Contraseña válida!")).toBeInTheDocument();
  });
});
