import { render, screen, fireEvent } from '@testing-library/react';
import UnitConverter from './UnitConverter';

describe('UnitConverter', () => {
  test('renderiza correctamente el input de Celsius y Fahrenheit', () => {
    render(<UnitConverter />);

    // Verificar que los inputs de Celsius y Fahrenheit estén en el documento
    expect(screen.getByPlaceholderText("Celsius")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Fahrenheit")).toBeInTheDocument();
  });

  test('realiza la conversión de Celsius a Fahrenheit correctamente', () => {
    render(<UnitConverter />);

    const celsiusInput = screen.getByPlaceholderText("Celsius");
    const fahrenheitInput = screen.getByPlaceholderText("Fahrenheit");
    const convertButton = screen.getByText("Convertir");

    // Escribir en el input de Celsius
    fireEvent.change(celsiusInput, { target: { value: "0" } });
    fireEvent.click(convertButton);

    // Verificar que la conversión es correcta (0°C = 32°F)
    expect(fahrenheitInput).toHaveValue("32.00");

    // Escribir en el input de Celsius con otro valor
    fireEvent.change(celsiusInput, { target: { value: "100" } });
    fireEvent.click(convertButton);

    // Verificar la conversión para 100°C (100°C = 212°F)
    expect(fahrenheitInput).toHaveValue("212.00");
  });

  test('no realiza conversión si el valor ingresado en Celsius no es un número válido', () => {
    render(<UnitConverter />);

    const celsiusInput = screen.getByPlaceholderText("Celsius");
    const fahrenheitInput = screen.getByPlaceholderText("Fahrenheit");
    const convertButton = screen.getByText("Convertir");

    // Escribir un valor no numérico en el input de Celsius
    fireEvent.change(celsiusInput, { target: { value: "abc" } });
    fireEvent.click(convertButton);

    // Verificar que el valor de Fahrenheit no se actualiza
    expect(fahrenheitInput).toHaveValue("");
  });
});
