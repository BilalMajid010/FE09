
import { useState } from "react";
import initialTasks from "./data/tasks";
import TaskForm from "./components/TaskForm";
import TaskSummary from "./components/TaskSummary";
import TaskFilters from "./components/TaskFilters";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
    const [tasks, setTasks] = useState(() =>
        initialTasks.map(task => ({
            ...task,
            settings: { ...task.settings }
        }))
    );

    const [filter, setFilter] = useState("all");
    const [search, setSearch] = useState("");

    // Add a task
    function addTask(title) {
        const newTask = {
            id: Date.now(),
            title,
            status: "pending",
            settings: {
                priority: "medium"
            }
        };

        setTasks(previousTasks => [
            ...previousTasks,
            newTask
        ]);
    }

    // Delete a task
    function deleteTask(id) {
        setTasks(previousTasks =>
            previousTasks.filter(task => task.id !== id)
        );
    }

    // Change task status
    function toggleTask(id) {
        setTasks(previousTasks =>
            previousTasks.map(task =>
                task.id === id
                    ? {
                        ...task,
                        status: task.status === "completed"
                            ? "pending"
                            : "completed"
                    }
                    : task
            )
        );
    }

    // Edit task title
    function editTask(id, newTitle) {
        setTasks(previousTasks =>
            previousTasks.map(task =>
                task.id === id
                    ? { ...task, title: newTitle }
                    : task
            )
        );
    }

    // Change nested priority
    function changePriority(id, priority) {
        setTasks(previousTasks =>
            previousTasks.map(task =>
                task.id === id
                    ? {
                        ...task,
                        settings: {
                            ...task.settings,
                            priority
                        }
                    }
                    : task
            )
        );
    }

    // Calculate task counts
    const total = tasks.length;

    const completed = tasks.filter(
        task => task.status === "completed"
    ).length;

    const pending = total - completed;

    // Filter and search tasks
    const filteredTasks = tasks.filter(task => {
        const matchesStatus =
            filter === "all" || task.status === filter;

        const matchesSearch = task.title
            .toLowerCase()
            .includes(search.toLowerCase());

        return matchesStatus && matchesSearch;
    });

    return (
        <div className="app">
            <header className="header">
                <h1>Task Manager</h1>
                <p>Manage your daily tasks</p>
            </header>

            <TaskSummary
                total={total}
                completed={completed}
                pending={pending}
            />

            <TaskForm onAddTask={addTask} />

            <TaskFilters
                filter={filter}
                onFilterChange={setFilter}
                search={search}
                onSearchChange={setSearch}
            />

            <TaskList
                tasks={filteredTasks}
                onDelete={deleteTask}
                onToggle={toggleTask}
                onEdit={editTask}
                onPriorityChange={changePriority}
            />
        </div>
    );
}

export default App;
