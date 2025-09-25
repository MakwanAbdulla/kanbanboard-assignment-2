import React from "react";
import { Routes, Route, Link, NavLink } from "react-router-dom";
import { KanbanProvider } from "./context/KanbanContext";
import BoardPage from "./pages/BoardPage";
import ColumnPage from "./pages/ColumnPage";

const App = () => {
    return (
        <KanbanProvider>
            <div className="app-container">
                <nav className="navbar">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }>
                        Home
                    </NavLink>
                    <NavLink
                        to="/column/todo"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }>
                        Tasks
                    </NavLink>
                    <NavLink
                        to="/column/doing"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }>
                        Doing
                    </NavLink>
                    <NavLink
                        to="/column/done"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }>
                        Done
                    </NavLink>
                </nav>

                <Routes>
                    <Route path="/" element={<BoardPage />} />
                    <Route path="/column/:status" element={<ColumnPage />} />
                </Routes>
            </div>
        </KanbanProvider>
    );
};

export default App;
