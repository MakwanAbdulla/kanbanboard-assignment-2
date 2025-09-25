import React, { createContext, useState, useContext } from "react";

const KanbanContext = createContext();
export const useKanban = () => useContext(KanbanContext);

export const KanbanProvider = ({ children }) => {
    const [tasks, setTasks] = useState([
        { id: 1, title: "Task 1", status: "todo" },
        { id: 2, title: "Task 2", status: "doing" },
        { id: 3, title: "Task 3", status: "done" },
    ]);
    const addTask = (title, description) => {
        const newTask = {
            id: String(Date.now()),
            title,
            description,
            status: "todo",
        };
        setTasks([...tasks, newTask]);
    };

    const moveTask = (taskId, newStatus) => {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === taskId ? { ...task, status: newStatus } : task
            )
        );
    };

    const updTask = (
        taskId,
        updatedTitle,
        updatedDescription,
        updatedStatus
    ) => {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === taskId
                    ? {
                          ...task,
                          title: updatedTitle,
                          description: updatedDescription,
                          status: updatedStatus,
                      }
                    : task
            )
        );
    };

    const delTask = (taskId) => {
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
    };

    const contextVal = {
        tasks,
        moveTask,
        updTask,
        addTask,
        delTask,
    };
    return (
        <KanbanContext.Provider value={contextVal}>
            {children}
        </KanbanContext.Provider>
    );
};
