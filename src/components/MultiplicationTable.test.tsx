// filepath: src/components/MultiplicationTable.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import MultiplicationTable from "./MultiplicationTable";

// Test 1: Verificar que el título principal se renderiza correctamente
test("renderiza el título principal", () => {
  // Renderiza el componente MultiplicationTable
  render(<MultiplicationTable />);

  // Obtiene el título "Tablas de Multiplicar" del DOM
  const titulo = screen.getByText("Tablas de Multiplicar");

  // Verifica que el título esté presente en el documento
  expect(titulo).toBeInTheDocument();
});

// Test 2: Verificar que se puede escribir en el input
test("permite escribir en el input", () => {
  // Renderiza el componente MultiplicationTable
  render(<MultiplicationTable />);

  // Obtiene el input donde se debe ingresar el número
  const input = screen.getByPlaceholderText("Número");

  // Simula el cambio en el input, escribiendo "7"
  fireEvent.change(input, { target: { value: "7" } });

  // Verifica que el valor del input es 7
  expect(input).toHaveValue(7);
});

// Test 3: Verificar que se genera la tabla del número ingresado
test("genera la tabla del número ingresado", () => {
  // Renderiza el componente MultiplicationTable
  render(<MultiplicationTable />);

  // Obtiene el input y el botón para generar la tabla
  const input = screen.getByPlaceholderText("Número");
  const button = screen.getByRole("button", { name: /Generar/i });

  // Simula que el usuario ingresa el número "3" en el input
  fireEvent.change(input, { target: { value: "3" } });

  // Simula el clic en el botón "Generar"
  fireEvent.click(button);

  // Verifica que la tabla para el número 3 se haya generado
  expect(screen.getByText("Tabla del 3")).toBeInTheDocument();
  
  // Verifica que al menos los primeros y últimos resultados de la tabla están presentes
  expect(screen.getByText("3 × 1 = 3")).toBeInTheDocument();
  expect(screen.getByText("3 × 10 = 30")).toBeInTheDocument();
});

// Test 4: Verificar que no se genera una tabla si no se ingresa un número
test("no genera tabla si no se escribe un número", () => {
  // Renderiza el componente MultiplicationTable
  render(<MultiplicationTable />);

  // Obtiene el botón "Generar"
  const button = screen.getByRole("button", { name: /Generar/i });

  // Simula el clic en el botón sin haber escrito un número en el input
  fireEvent.click(button);

  // Verifica que no se muestra ninguna tabla (no debe haber ningún texto que contenga "Tabla del")
  expect(screen.queryByText(/Tabla del/)).toBeNull();
});

// Test 5: Verificar que la tabla siempre tiene 10 resultados
test("la tabla siempre tiene 10 resultados", () => {
  // Renderiza el componente MultiplicationTable
  render(<MultiplicationTable />);

  // Obtiene el input y el botón para generar la tabla
  const input = screen.getByPlaceholderText("Número");
  const button = screen.getByRole("button", { name: /Generar/i });

  // Simula que el usuario ingresa el número "4" en el input
  fireEvent.change(input, { target: { value: "4" } });

  // Simula el clic en el botón "Generar"
  fireEvent.click(button);

  // Obtiene todos los elementos de la tabla que tienen el rol "listitem" (cada resultado de la tabla)
  const filas = screen.getAllByRole("listitem");

  // Verifica que la tabla contenga exactamente 10 resultados
  expect(filas).toHaveLength(10);
});
