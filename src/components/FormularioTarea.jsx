import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";


export function FormularioTarea(){
    const[titulo,setTitulo]=useState("");
    const[descripcion,setDescripcion]=useState("")

    const{addNewTask,setNuevaTarea}=useContext(TaskContext)

    const handleSubmit = (e) =>{
        e.preventDefault();
        addNewTask(titulo, descripcion)
        setTitulo("");//para que se borre el input 
        setDescripcion("");
        setNuevaTarea(false)
    }
    

    return(
        <div className="w-full max-w-md bg-gray-800 p-6 rounded-xl shadow-md mb-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                    value={titulo}
                    placeholder="Introduce el título de la tarea"
                    onChange={(e) => setTitulo(e.target.value)}
                    className="p-2 bg-gray-700 text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    value={descripcion}
                    placeholder="Introduce la descripción de la tarea"
                    onChange={(e) => setDescripcion(e.target.value)}
                    className="p-2 bg-gray-700 text-white rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 transition-colors rounded-lg py-2"
                >
                    Guardar
                </button>
            </form>
        </div>
    );
}