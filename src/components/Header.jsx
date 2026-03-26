export const Header = ({clickAddTaskForm})=>{
    return (
        <div className="header">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1>To-Do List</h1>
            <button className="btn-add" onClick={clickAddTaskForm}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                Add Task
            </button>
            </div>
            <p>Friday, February 20, 2026</p>
        </div>
    )
}

export default Header;