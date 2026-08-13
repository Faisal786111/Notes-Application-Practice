import { useEffect, useState } from 'react'
import './App.css'
import {createTask, getTasks, updateTask, deleteTask} from "./api/tasks"

function App() {
  const [tasks, setTasks] = useState([]);
  const [name, setName] = useState(""); 

  const loadTasks = async () => { 
      const data = await getTasks();
      setTasks(data);
  };

  useEffect(() => {
      loadTasks();
  }, []);

  const handleAdd = async () => { 
    await createTask({name}); 
    setName("");
    loadTasks(); 
  };

  const handleDelete = async (id) => { 
    await deleteTask(id); 

    loadTasks(); 
  };

  return (
    <>
      <h1>Task</h1>
      <input value = {name} onChange={e => setName(e.target.value)} placeholder='Enter task name'/>
      <button onClick={handleAdd}>Add</button>

      <ul>
        {tasks.map(task => (
          <li key = {task.id}>
            {task.name}
            <button onClick={() => handleDelete(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default App
