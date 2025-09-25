import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useKanban } from "../context/KanbanContext";
import TaskCards from "../components/TaskCards.jsx";
import TaskDetails from "../components/TaskDetails.jsx";

export default function ColumnPage() {
    const { status } = useParams();
    const { tasks } = useKanban();
    const [selectedTask, setSelectedTask] = useState(null);

    const columnTasks = tasks.filter((task) => task.status === status);

    const getColumnTitle = (status) => {
        switch (status) {
            case "todo":
                return "Tasks";
            case "doing":
                return "Doing";
            case "done":
                return "Done";
            default:
                return "Tasks";
        }
    };

    const handleCardClick = (task) => {
        setSelectedTask(task);
    };

    const handleCloseModal = () => {
        setSelectedTask(null);
    };

    return (
        <div className="kanban-column-page">
            <Link
                to="/"
                style={{ marginBottom: "20px", display: "inline-block" }}>
                <button>Back to Board</button>
            </Link>
            <div
                className="kanban-column"
                style={{ width: "100%", maxWidth: "600px" }}>
                <h2 className="column-title">
                    {getColumnTitle(status)} ({columnTasks.length})
                </h2>
                {columnTasks.map((task) => (
                    <TaskCards
                        key={task.id}
                        task={task}
                        onCardClick={handleCardClick}
                    />
                ))}
            </div>

            {selectedTask && (
                <TaskDetails task={selectedTask} onClose={handleCloseModal} />
            )}
        </div>
    );
}
