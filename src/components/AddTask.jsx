import { useEffect, useState } from "react";

const AddTask = ({tasks, filteredTasks, setTaskArr, setShowAddTaskForm, editTaskId, setEditTaskId})=>{
    const [task, setTask] = useState({
        title: '',
        date: new Date().toLocaleDateString('En-ca'),
        priority: 'low'
    });

    useEffect(()=>{
        if(editTaskId){
            const currentTask = tasks.find((task)=>task.id===editTaskId);
            setTask(currentTask);
        }
    },[editTaskId]);

    const setTaskValues = (event)=>{
        setTask((prev)=>(
            {
                ...prev,
                [event.target.name] :  event.target.value
            }
        ));
    }

    const addNewTask = ()=>{
        if(editTaskId){
            const newTaskArr = tasks.map((item)=>{
                if(item.id===editTaskId){
                    return {
                        ...task,
                        id: editTaskId
                    }
                }
                return item;
            });
            setTaskArr(newTaskArr);
            setEditTaskId(null);
        }
        else{
            setTaskArr((prev)=>[...prev, {...task, id : Date.now(), status: 'pending'}]);
        }
        setShowAddTaskForm(false);
    }

    const cancelAddTask = ()=>{
        setShowAddTaskForm(false)
        setEditTaskId(null);
    }

    return (
        <div className="add-task-form">
            <input type="text" placeholder="What needs to be done?" className="add-input" name="title" value={task.title} onChange={setTaskValues}/>
            <div className="add-options">
                <div className="add-option-group">
                    <input type="date" className="add-date" name="date" value={task.date} onChange={setTaskValues} />
                </div>
                <div className="add-option-group">
                    <select className="add-priority" name="priority" value={task.priority} onChange={setTaskValues}>
                        <option value="low">Low Priority</option>
                        <option value="medium">Medium Priority</option>
                        <option value="high">High Priority</option>
                    </select>
                </div>
            </div>
            <div className="add-actions">
                <button className="btn-cancel" onClick={cancelAddTask}>Cancel</button>
                <button className="btn-save" onClick={addNewTask}>{editTaskId ? 'Update Task' : 'Add Task'}</button>
            </div>
        </div>
    )
}

export default AddTask;