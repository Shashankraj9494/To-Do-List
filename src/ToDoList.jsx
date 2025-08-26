import React,{useState} from 'react'

const ToDoList = () => {

  const [tasks,setTasks] = useState([]);
  const [newTask,setNewTask] = useState("");

  function handleChangeInput(event){
    setNewTask(event.target.value)
  }

  function addTask(){
    
    if(newTask.trim() !== ""){
      setTasks(t => [...t,newTask])
      setNewTask("")
    }
  }

  function deleteTask(index){
    const upatedTasks = tasks.filter((_,i)=>i !== index);
    setTasks(upatedTasks)
  }

  function moveUp(index){
    if(index > 0){
      const upatedTasks = [...tasks];
      [upatedTasks[index - 1], upatedTasks[index]] = [upatedTasks[index], upatedTasks[index - 1]];
      setTasks(upatedTasks)
    }
  }
  function moveDown(index){
     if(index < tasks.length - 1){
      const upatedTasks = [...tasks];
      [upatedTasks[index + 1], upatedTasks[index]] = [upatedTasks[index], upatedTasks[index + 1]];
      setTasks(upatedTasks)
    }
  }


  return (
  <div className='to-do-list'>
      <h1>ToDoList</h1>
    <div>
      <input
        type='text'
        placeholder='Enter a task...'
        onChange={handleChangeInput}
        value={newTask}
      />
      <button
        onClick={addTask}
        className='add-button'>
        Add
      </button>
    </div>
    <ol>
      {tasks.map((task, index) =>
         <li key={index}>
          <span className="text">{task}</span>
          <button
          className='delete-button'
          onClick={()=>deleteTask(index)}>
          Delete
          </button>
          <button
          className='move-button'
          onClick={()=>moveUp(index)}>
          Up
          </button>
          <button
          className='move-button'
          onClick={()=>moveDown(index)}>
          Down
          </button>
         </li>
      )}
    </ol>
      
  </div>
  )
}

export default ToDoList
