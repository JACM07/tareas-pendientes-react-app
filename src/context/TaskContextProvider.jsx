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


    function addNewTask(taskTitle, taskDescription){
    /*[...tasks,task]Copia los elementos de tasks y agregale task*/
    setTasks([...tasks,{
      id:tasks.length + 1,
      titulo:taskTitle,
      descripcion: taskDescription,
      completada:false
    }])
    }
    
    function deleteTask(id){
      const taskNuevo= tasks.filter((task) => task.id !== id);//guarda todos menos el que cumple la condición(el eliminado)
      setTasks(taskNuevo)
    }


    return(
        <TaskContext.Provider value={{
            tasks,
            addNewTask,
            nuevaTarea,
            setNuevaTarea,
            deleteTask
        }}>
            {props.children}
        </TaskContext.Provider>
    );
}






