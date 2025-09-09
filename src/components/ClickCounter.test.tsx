import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ClickCounter from './ClickCounter';

describe('ClickCounter', () => {
  beforeEach(() => {
    // Limpiar localStorage antes de cada prueba para evitar efectos persistentes entre pruebas
    localStorage.clear();
  });

  afterEach(() => {
    // Restaurar mocks y limpiar localStorage después de cada prueba
    jest.restoreAllMocks();
    localStorage.clear();
  });

  test('renderiza correctamente el contador y el botón', () => {
    render(<ClickCounter />);
    
    // Verificar que el texto del contador se muestra correctamente en la pantalla
    expect(screen.getByText(/Has hecho clic \d+ veces\./)).toBeInTheDocument();
    
    // Verificar que el botón de incremento está presente
    expect(screen.getByText('Incrementar')).toBeInTheDocument();
  });

  test('incrementa el contador cuando se hace clic en el botón', () => {
    render(<ClickCounter />);
    const button = screen.getByText('Incrementar');
    
    // Simular un clic en el botón para incrementar el contador
    fireEvent.click(button);
    
    // Verificar que el contador se ha incrementado a 1
    expect(screen.getByText(/Has hecho clic 1 veces\./)).toBeInTheDocument();
    
    // Hacer clic nuevamente en el botón para incrementar el contador otra vez
    fireEvent.click(button);
    
    // Verificar que el contador se ha incrementado a 2
    expect(screen.getByText(/Has hecho clic 2 veces\./)).toBeInTheDocument();
  });

  test('mantiene el contador entre sesiones utilizando localStorage', async () => {
    // Configurar el localStorage para tener un valor inicial
    localStorage.setItem('clickCount', '5');
    
    render(<ClickCounter />);
    
    // Esperar a que el efecto del componente lea el localStorage y actualice el DOM
    await waitFor(() => {
      // Verificar que el contador muestra correctamente el valor 5 desde localStorage
      const text = screen.getByText((content, element) => {
        return element?.tagName.toLowerCase() === 'p' && 
               content.includes('Has hecho clic') && 
               content.includes('5') && 
               content.includes('veces');
      });
      expect(text).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  test('actualiza el localStorage cuando se incrementa el contador', async () => {
    // Asegurarse de que el localStorage está limpio antes de la prueba
    localStorage.clear();
    
    render(<ClickCounter />);
    const button = screen.getByText('Incrementar');

    // Hacer clic en el botón para incrementar el contador
    fireEvent.click(button);

    // Esperar a que el contador se haya actualizado en el DOM
    await waitFor(() => {
      const text = screen.getByText((content, element) => {
        return element?.tagName.toLowerCase() === 'p' && 
               content.includes('Has hecho clic') && 
               content.includes('1') && 
               content.includes('veces');
      });
      expect(text).toBeInTheDocument();
    }, { timeout: 3000 });

    // Esperar a que el localStorage también se haya actualizado con el nuevo valor
    await waitFor(() => {
      expect(localStorage.getItem('clickCount')).toBe('1');
    }, { timeout: 3000 });
  });
});
