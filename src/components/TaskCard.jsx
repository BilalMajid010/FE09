
function TaskCard({
    task,
    onDelete,
    onToggle,
    onEdit,
    onPriorityChange
}) {
    function handleEdit() {
        const newTitle = prompt("Enter updated task title:", task.title);

        if (newTitle !== null && newTitle.trim() !== "") {
            onEdit(task.id, newTitle.trim());
        }
    }

    return (
        <div className={`task-card ${task.status}`}>
            <div className="task-info">
                <h3>{task.title}</h3>

                <span className={`priority ${task.settings.priority}`}>
                    {task.settings.priority} priority
                </span>

                <span className="task-status">
                    {task.status}
                </span>
            </div>

            <div className="task-actions">
                <button onClick={() => onToggle(task.id)}>
                    {task.status === "completed"
                        ? "Mark Pending"
                        : "Complete"}
                </button>

                <button onClick={handleEdit}>
                    Edit
                </button>

                <select
                    value={task.settings.priority}
                    onChange={event =>
                        onPriorityChange(task.id, event.target.value)
                    }
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>

                <button
                    className="delete-button"
                    onClick={() => onDelete(task.id)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TaskCard;
