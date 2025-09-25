import React, { useState } from "react";
import { useKanban } from "../context/KanbanContext";

export default function Form() {
    const { addTask } = useKanban();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim()) {
            addTask(title, description);
            setTitle("");
            setDescription("");
        }
    };

    return (
        <div className="add-task-form">
            <h3>Save what you need...</h3>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Task"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}></textarea>
                <button type="submit" className="submit-btn">
                    Add Task
                </button>
            </form>
        </div>
    );
}
