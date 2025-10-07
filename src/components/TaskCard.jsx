import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";

export function TaskCard({id, titulo, descripcion}){

    const{deleteTask}=useContext(TaskContext)
    const [completada, setCompletada] = useState(false);
    
    return(
        <div
            className={`p-4 rounded-xl shadow-md border border-gray-700 transition-all ${
            completada ? "bg-green-800/40" : "bg-gray-800" }`}
        >
            <h2
                className={`text-xl font-semibold ${
                completada ? "line-through text-gray-400" : "" }`}
            >
                {titulo}
            </h2>

            <p className={`text-gray-300 mt-2 ${completada ? "text-gray-500" : ""}`}>
                {descripcion}
            </p>

            <div className="mt-4 flex gap-3">
                <button onClick={() => setCompletada(!completada)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    completada ? "bg-green-600 hover:bg-green-700" : "bg-yellow-500 hover:bg-yellow-600" }`}
            >
                {completada ? "Completada" : "Marcar como completada"}
            </button>

            <button onClick={() => deleteTask(id)}
                className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-sm font-medium transition-colors"
            >
                Eliminar
            </button>
      </div>
    </div>
    );
}