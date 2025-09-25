import React, { useState, useEffect } from "react";
import { useKanban } from "../context/KanbanContext";

const TaskDetails = ({ task, onClose }) => {
    const { updTask, delTask } = useKanban();
    const [editedTitle, setEditedTitle] = useState(task.title);
    const [editedDescription, setEditedDescription] = useState(
        task.description
    );
    const [editedStatus, setEditedStatus] = useState(task.status);

    useEffect(() => {
        setEditedTitle(task.title);
        setEditedDescription(task.description);
        setEditedStatus(task.status);
    }, [task]);
    const handleSave = () => {
        updTask(task.id, editedTitle, editedDescription, editedStatus);
        onClose();
    };

    const handleDelete = () => {
        delTask(task.id);
        onClose();
    };

    if (!task) return null;

    return (
        <div className="edit-container" onClick={onClose}>
            <div className="edit-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-button" onClick={onClose}>
                    &times;
                </button>
                <h2>Edit Task</h2>
                <label>
                    Title:
                    <input
                        type="text"
                        value={editedTitle}
                        onChange={(e) => setEditedTitle(e.target.value)}
                    />
                </label>
                <label>
                    Description:
                    <textarea
                        value={editedDescription}
                        onChange={(e) =>
                            setEditedDescription(e.target.value)
                        }></textarea>
                </label>
                <label>
                    Status:
                    <select
                        value={editedStatus}
                        onChange={(e) => setEditedStatus(e.target.value)}>
                        <option value="todo">Todo</option>
                        <option value="doing">Doing</option>
                        <option value="done">Done</option>
                    </select>
                </label>
                <button onClick={handleSave}>Save</button>
                <button className="delete-button" onClick={handleDelete}>
                    Delete
                </button>
            </div>
        </div>
    );
};

export default TaskDetails;
