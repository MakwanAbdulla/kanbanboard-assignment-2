import React from "react";
import { useKanban } from "../context/KanbanContext";

const TaskCards = ({ task, onCardClick }) => {
    const { moveTask } = useKanban();

    return (
        <div className="task-card" onClick={() => onCardClick(task)}>
            <h2>{task.title}</h2>
            <p>{task.description}</p>
            <div
                className="btn-move-container"
                onClick={() => onCardClick(task)}>
                {task.status !== "todo" && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            moveTask(task.id, "todo");
                        }}>
                        Move to Todo
                    </button>
                )}
                {task.status !== "doing" && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            moveTask(task.id, "doing");
                        }}>
                        {" "}
                        Doing{" "}
                    </button>
                )}
                {task.status !== "done" && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            moveTask(task.id, "done");
                        }}>
                        Done
                    </button>
                )}
            </div>
        </div>
    );
};

export default TaskCards;
