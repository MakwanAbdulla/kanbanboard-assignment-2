import React from "react";
import { Link } from "react-router-dom";
import Card from "./TaskCards.jsx";

export default function Columns({ title, status, tasks, onCardClick }) {
    return (
        <div className="columns">
            <Link to={`/column/${status}`}>
                <h2 className="column-title">
                    {title} ({tasks.length})
                </h2>
            </Link>
            {tasks.map((task) => (
                <Card key={task.id} task={task} onCardClick={onCardClick} />
            ))}
        </div>
    );
}
