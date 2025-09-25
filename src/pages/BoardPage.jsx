import React, { useState } from "react";
import { useKanban } from "../context/KanbanContext";
import Columns from "../components/Columns.jsx";
import Form from "../components/Form.jsx";
import TaskDetails from "../components/TaskDetails.jsx";

const BoardPage = () => {
    const { tasks } = useKanban();
    const [selectedTask, setSelectedTask] = useState(null);

    const todoTasks = tasks.filter((task) => task.status === "todo");
    const doingTasks = tasks.filter((task) => task.status === "doing");
    const doneTasks = tasks.filter((task) => task.status === "done");

    const handleCardClick = (task) => {
        setSelectedTask(task);
    };

    const handleCloseModal = () => {
        setSelectedTask(null);
    };

    return (
        <>
            <Form />
            <div className="kanban-board">
                <Columns
                    title="Tasks"
                    status="todo"
                    tasks={todoTasks}
                    onCardClick={handleCardClick}
                />
                <Columns
                    title="Doing"
                    status="doing"
                    tasks={doingTasks}
                    onCardClick={handleCardClick}
                />
                <Columns
                    title="Done"
                    status="done"
                    tasks={doneTasks}
                    onCardClick={handleCardClick}
                />
            </div>

            {selectedTask && (
                <TaskDetails task={selectedTask} onClose={handleCloseModal} />
            )}
        </>
    );
};

export default BoardPage;
