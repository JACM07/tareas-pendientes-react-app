import { useContext } from "react";
import { TaskCard } from "./components/TaskCard";
import {TaskContext} from "./context/TaskContext"
import { TaskForm } from "./components/TaskForm";

function App() {

  const {tasks,nuevaTarea,setNuevaTarea}=useContext(TaskContext)

  return(
    <main className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-6 text-blue-400">Tareas Pendientes</h1>
      
      <button
        onClick={() => setNuevaTarea(!nuevaTarea)}
        className="mb-6 px-4 py-2 bg-blue-600 hover:bg-blue-700 transition-colors rounded-lg"
      >
        Nueva Tarea
      </button>

      {nuevaTarea ? <TaskForm/> : null}

      {tasks.length < 1 ? <h2 className="text-gray-400 mt-6">No hay tareas pendientes</h2> : null}

      <div className="grid gap-4 w-full max-w-lg mt-4">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}                 
            id={task.id}
            titulo={task.titulo}
            descripcion={task.descripcion}
            completada={task.completada}    
          />
        ))}
      </div>
      
    </main>
  );
}

export default App
