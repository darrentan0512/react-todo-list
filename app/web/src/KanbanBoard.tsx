"use client";
import React, { useState } from 'react';
import { Task } from './components/TaskCard/TaskCard';
import { INITIAL_TASKS } from './common/constants/task.constants';
import { KANBAN_COLS } from './common/constants/kanban.constant';
import KanbanCol from './components/Kanban/KanbanCol';

function KanbanBoard() {
    const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS as Task[]);

    const handleEdit = (task: Task) => {
        console.log("Edit task:", task);
        alert(`Editing task: ${task.title}`);
    };

    const handleDelete = (id: string | number) => {
        setTasks(prev => prev.filter(t => t.id !== id));
    };

    const handleToggle = (id: string | number) => {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
    };

    const handleDrop = (col: string, e: React.DragEvent<HTMLDivElement>) => {
        const taskIdStr = e.dataTransfer.getData("taskId");
        if (!taskIdStr) return;
        const taskId = isNaN(Number(taskIdStr)) ? taskIdStr : Number(taskIdStr);
        setTasks(prev => prev.map(t => t.id === taskId ? { ...t, col } : t));
    };

    const handleAddInCol = (col: string) => {
        alert(`Adding task in column: ${col}`);
    };

    return (
        <div style={{ padding: "40px", width: "100%", boxSizing: "border-box", fontFamily: "system-ui, sans-serif" }}>
            <h1 style={{ marginBottom: "20px" }}>My Tasks</h1>
            <div style={{ display: "flex", gap: "20px", overflowX: "auto", paddingBottom: "20px" }}>
                {KANBAN_COLS.map(col => (
                    <KanbanCol
                        key={col}
                        col={col}
                        tasks={tasks.filter(t => t.col === col)}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        onToggle={handleToggle}
                        onDrop={handleDrop}
                        onAddInCol={handleAddInCol}
                    />
                ))}
            </div>
        </div>
    );
}

export default KanbanBoard;