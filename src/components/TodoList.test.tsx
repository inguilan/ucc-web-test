import { render, screen, fireEvent } from "@testing-library/react";
import TodoList from "./TodoList";

// Test 1: Verificar que el título y el input se renderizan correctamente
test("renderiza el título y el input", () => {
  // Renderiza el componente TodoList
  render(<TodoList />);

  // Verifica que el texto "Lista de Tareas" esté presente en el documento
  expect(screen.getByText("Lista de Tareas")).toBeInTheDocument();

  // Verifica que el campo de input con el placeholder "Nueva tarea" esté presente
  expect(screen.getByPlaceholderText("Nueva tarea")).toBeInTheDocument();
});

// Test 2: Verificar que se puede agregar una tarea
test("permite agregar una tarea", () => {
  // Renderiza el componente TodoList
  render(<TodoList />);
  //permita al usuario escribir una tarea 
  // Obtiene el campo de input y el botón de agregar
  const input = screen.getByPlaceholderText("Nueva tarea");
  const button = screen.getByText("Agregar");

  // Simula el cambio en el input (escribiendo "Comprar leche")
  fireEvent.change(input, { target: { value: "Comprar leche" } });

  // Simula el clic en el botón de agregar
  fireEvent.click(button);

  // Verifica que la tarea "Comprar leche" aparece en la lista
  expect(screen.getByText("Comprar leche")).toBeInTheDocument();
});

// Test 3: Verificar que se puede agregar una tarea
test("permite agregar una tarea", () => {
  // Renderiza el componente TodoList
  render(<TodoList />);

  // Obtiene el campo de input y el botón de agregar
  const input = screen.getByPlaceholderText("Nueva tarea");
  const button = screen.getByText("Agregar");

  // Simula el cambio en el input (escribiendo "Comprar leche")
  fireEvent.change(input, { target: { value: "Comprar leche" } });

  // Simula el clic en el botón de agregar
  fireEvent.click(button);

  // Obtiene el botón de eliminar de la tarea
  const deleteButton = screen.getByText("Eliminar");

  // Simula el clic en el botón de eliminar
  fireEvent.click(deleteButton);

  // Verifica que la tarea "Comprar leche" ya no está en el documento (se eliminó)
  expect(screen.queryByText("Comprar leche")).toBeNull();
});

// Test 4: Verificar que el boton e|liminar elimina la tarea correcta
test("elimina la tarea correcta al hacer clic en el botón Eliminar", () => {
  // Renderiza el componente TodoList
  render(<TodoList />);

  // Obtiene el botón de agregar
  const button = screen.getByText("Agregar");

  // Simula el clic en el botón de agregar sin haber escrito nada en el input
  fireEvent.click(button);

  // Verifica que no se ha agregado ningún elemento de lista
  expect(screen.queryByRole("listitem")).toBeNull();
});
