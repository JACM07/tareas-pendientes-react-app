import { useContext } from "react";
import { TaskCard } from "./components/TaskCard";
import {TaskContext} from "./context/TaskContext"
import { FormularioTarea } from "./components/FormularioTarea";



function App() {

  const {tasks,nuevaTarea,setNuevaTarea}=useContext(TaskContext)

  //TODO: corregir bugs de marcar como completada y eliminar

  return(
    <main className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-6 text-blue-400">Tareas Pendientes</h1>
      
      <button
        onClick={() => setNuevaTarea(!nuevaTarea)}
        className="mb-6 px-4 py-2 bg-blue-600 hover:bg-blue-700 transition-colors rounded-lg"
      >
        Nueva Tarea
      </button>

      {nuevaTarea ? <FormularioTarea/> : null}

      {tasks.length < 1 ? <h2 className="text-gray-400 mt-6">No hay tareas pendientes</h2> : null}

      <div className="grid gap-4 w-full max-w-lg mt-4">
        {tasks.map((task,index)=>(
            <TaskCard key={index} titulo={task.titulo} descripcion={task.descripcion} id={task.id}/>
        ))}
      </div>
      
    </main>
  );
}

export default App
