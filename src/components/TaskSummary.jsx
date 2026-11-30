
function TaskSummary({ total, completed, pending }) {
    return (
        <div className="summary">
            <div className="summary-card">
                <h3>Total Tasks</h3>
                <p>{total}</p>
            </div>

            <div className="summary-card">
                <h3>Completed</h3>
                <p>{completed}</p>
            </div>

            <div className="summary-card">
                <h3>Pending</h3>
                <p>{pending}</p>
            </div>
        </div>
    );
}

export default TaskSummary;
