import { useEffect, useState } from 'react'
import './App.css'
import AddTask from './components/AddTask'
import Header from './components/Header'
import Tasks from './components/Tasks'
function App() {

  const [showAddTaskForm, setShowAddTaskForm] = useState(false);
  const [tasksArr, setTaskArr] = useState(()=>{
    const storedTasks = localStorage.getItem("tasks");
    return storedTasks ? JSON.parse(storedTasks) : [];
  });
  const [editTaskId, setEditTaskId] = useState(null);
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  const filteredTasks = tasksArr.filter((task) => {
    return (
      (priorityFilter !== 'all' ? task.priority === priorityFilter : true) &&
      (dateFilter != '' ? task.date === dateFilter : true)
    )
  });


  useEffect(()=>{
    localStorage.setItem("tasks", JSON.stringify(tasksArr));
  },[tasksArr]);

  const addTask = () => {
    setShowAddTaskForm(true);
    setPriorityFilter('all');
    setDateFilter('');
  }

  const changeTaskStatus = (id) => {
    const newTaskArr = tasksArr.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          status: task.status === 'done' ? 'pending' : 'done'
        };
      }
      return task;
    });
    setTaskArr(newTaskArr);
  }

  const deleteTask = (id) => {
    const newTaskArr = tasksArr.filter((task) => task.id != id);
    setTaskArr(newTaskArr);
  }

  const editTask = (id) => {
    setShowAddTaskForm(true);
    setEditTaskId(id);
  }

  return (
    <>
      <div className="card">
        <Header clickAddTaskForm={addTask} />
        {showAddTaskForm ? <AddTask setTaskArr={setTaskArr} setShowAddTaskForm={setShowAddTaskForm} editTaskId={editTaskId} tasks={tasksArr} filteredTasks={filteredTasks} setEditTaskId={setEditTaskId} /> : (tasksArr.length > 0 ? <Tasks tasks={tasksArr} filteredTasks={filteredTasks} changeStatus={changeTaskStatus} deleteTask={deleteTask} editTask={editTask} setPriorityFilter={setPriorityFilter} setDateFilter={setDateFilter} priorityFilter={priorityFilter} dateFilter={dateFilter} /> : (
          <div className="empty-msg" id="emptyMsg">
            ToDo List is empty
          </div>
        ))}
      </div>
    </>
  )
}

export default App
