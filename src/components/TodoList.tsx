import { useState } from "react";

export default function TodoList() {
  // Estado que guarda las tareas (es un array de strings)
  const [tasks, setTasks] = useState<string[]>([]);
  
  // Estado que guarda el valor del input donde el usuario escribe la tarea
  const [task, setTask] = useState("");

  // Función para agregar una tarea a la lista
  const addTask = () => {
    // Solo agrega la tarea si no está vacía (elimina espacios en blanco)
    if (task.trim()) {
      // Se actualiza el estado de tasks con una nueva tarea
      setTasks([...tasks, task]);
      
      // Resetea el input después de agregar la tarea
      setTask("");
    }
  };

  // Función para eliminar una tarea específica de la lista
  const removeTask = (index: number) => {
    // Filtra la lista de tareas y elimina la tarea cuyo índice coincide con el dado
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="h-full w-full p-6">
      {/* Título principal */}
      <h1 className="text-2xl font-bold mb-4">Lista de Tareas</h1>
      
      {/* Formulario para agregar una nueva tarea */}
      <div className="flex gap-2 mb-4">
        {/* Input para escribir la nueva tarea */}
        <input
          type="text"
          className="border rounded-lg p-2 flex-1"
          placeholder="Nueva tarea"
          value={task} // El valor del input es el estado 'task'
          onChange={(e) => setTask(e.target.value)} // Actualiza el estado 'task' cada vez que el usuario escribe
        />
        
        {/* Botón para agregar la tarea */}
        <button
          onClick={addTask} // Llama a la función 'addTask' cuando se hace clic
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Agregar
        </button>
      </div>
      
      {/* Lista de tareas */}
      <ul className="space-y-2">
        {/* Mapea las tareas y crea un 'li' para cada una */}
        {tasks.map((t, index) => (
          <li key={index} className="flex justify-between items-center">
            {/* Muestra la tarea */}
            <span>{t}</span>
            
            {/* Botón para eliminar la tarea */}
            <button
              onClick={() => removeTask(index)} // Llama a 'removeTask' pasando el índice de la tarea
              className="text-red-500 hover:underline"
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
