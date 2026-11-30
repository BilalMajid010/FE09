
import TaskCard from "./TaskCard";

function TaskList({
    tasks,
    onDelete,
    onToggle,
    onEdit,
    onPriorityChange
}) {
    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <h2>No tasks found</h2>
                <p>Add a task or change your search and filter.</p>
            </div>
        );
    }

    return (
        <div className="task-list">
            {tasks.map(task => (
                <TaskCard
                    key={task.id}
                    task={task}
                    onDelete={onDelete}
                    onToggle={onToggle}
                    onEdit={onEdit}
                    onPriorityChange={onPriorityChange}
                />
            ))}
        </div>
    );
}

export default TaskList;
