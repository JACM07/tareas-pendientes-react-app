import { useEffect, useState } from "react";
import { TaskContext } from "./TaskContext";
import { tareasIniciales } from "../data/tasks";

export function TaskContextProvider(props){

    //Arreglo de tareas
    const [tasks,setTasks]=useState([]);

    //Para que aparezca botón
    const[nuevaTarea,setNuevaTarea]=useState(false)

    useEffect(()=>{
      setTasks(tareasIniciales);
    },[]);


    function addNewTask(taskTitle, taskDescription) {
        const newId =
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : Date.now().toString();

        const nueva = {
          id: newId,
          titulo: taskTitle,
          descripcion: taskDescription,
          completada: false,
        };

        setTasks((prev) => [...prev, nueva]);
    }

    function deleteTask(id) {
      setTasks((prev) => prev.filter((task) => task.id !== id));//guarda todos menos el que cumple la condición(el eliminado)
    }

    function toggleComplete(id) {
      setTasks((prev) =>
        prev.map((task) =>
        task.id === id ? { ...task, completada: !task.completada } : task
        )
      );
    }


    return(
        <TaskContext.Provider
          value={{
            tasks,
            addNewTask,
            deleteTask,
            toggleComplete,
            nuevaTarea,
            setNuevaTarea,
          }}
        >
          {props.children}
        </TaskContext.Provider>
    );
}






