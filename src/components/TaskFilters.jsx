
function TaskFilters({
    filter,
    onFilterChange,
    search,
    onSearchChange
}) {
    return (
        <div className="filters">
            <div className="filter-buttons">
                <button
                    className={filter === "all" ? "active" : ""}
                    onClick={() => onFilterChange("all")}
                >
                    All
                </button>

                <button
                    className={filter === "pending" ? "active" : ""}
                    onClick={() => onFilterChange("pending")}
                >
                    Pending
                </button>

                <button
                    className={filter === "completed" ? "active" : ""}
                    onClick={() => onFilterChange("completed")}
                >
                    Completed
                </button>
            </div>

            <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={event => onSearchChange(event.target.value)}
            />
        </div>
    );
}

export default TaskFilters;
