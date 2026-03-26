const Tasks = ({tasks, filteredTasks, changeStatus, deleteTask, editTask, setPriorityFilter, setDateFilter, priorityFilter, dateFilter}) => {
    const totalTasks = filteredTasks.length;
    const doneTasks = filteredTasks.filter((task)=>task.status==='done').length;
    const pendingTasks = totalTasks - doneTasks;

    

    const formatDate = (dateStr)=>{
        const today = new Date();
        const date = new Date(dateStr);

        const todayMid = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const dateMid = new Date(date.getFullYear(), date.getMonth(), date.getDate());

        const diff = Math.round((dateMid - todayMid)/ (1000 * 60 * 60 * 24));

        const formattedDate = date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric"
        })

        if(diff===0) return "Today · " + formattedDate;
        if(diff===1) return "Tomorrow · " + formattedDate;
        if(diff===-1) return "Yesterday · " + formattedDate ;

        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric"
        });
        
    }
    return (
        <>
            <div className="filters">
                <div className="filter-group">
                    <label>Filter by Date</label>
                    <div className="date-input-wrap">
                        <input type="date" id="filterDate" value={dateFilter} onChange={(event)=>{setDateFilter(event.target.value)}} />
                    </div>
                </div>
                <div className="filter-group">
                    <label>Filter by Priority</label>
                    <select id="filterPriority" value={priorityFilter} onChange={(event)=>{setPriorityFilter(event.target.value)}}>
                        <option value="all">All Priorities</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>
                </div>
            </div>

            <div className="stats">
                <div className="stat">
                    <div className="stat-num" id="statTotal">
                        {totalTasks}
                    </div>
                    <div className="stat-label">Total</div>
                </div>
                <div className="stat">
                    <div className="stat-num" id="statDone">
                        {doneTasks}
                    </div>
                    <div className="stat-label">Done</div>
                </div>
                <div className="stat">
                    <div className="stat-num" id="statLeft">
                        {pendingTasks}
                    </div>
                    <div className="stat-label">Remaining</div>
                </div>
            </div>
            {filteredTasks.length ? (
                <ul className="task-list" id="taskList">
                    {filteredTasks.map((task)=>
                    (
                        <li key={task.id}
                            className={`task-item ${task.status}`}
                            data-priority={task.priority}
                        >
                            <div className="check-box" onClick={()=>changeStatus(task.id)}></div>
                            <div className="task-info">
                                <div className="task-name">{task.title}</div>
                                <div className="task-meta">{formatDate(task.date)}</div>
                            </div>
                            <span className={`badge ${task.priority}`}>{task.priority}</span>
                            <div className="task-actions">
                                <button className="btn-icon edit" title="Edit" onClick={()=>editTask(task.id)}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                </button>
                                <button className="btn-icon delete" title="Delete" onClick={()=>deleteTask(task.id)}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="empty-msg" id="emptyMsg">
                    No Task matches your filter.
                </div>
            )}
        </>
    )
}

export default Tasks;