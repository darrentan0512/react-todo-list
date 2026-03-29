"use client";
import React, { useState } from "react";
import { Task } from "./components/TaskCard/Task";
import { INITIAL_TASKS } from "./common/constants/task.constants";
import { KANBAN_COLS } from "./common/constants/kanban.constant";
import KanbanCol from "./components/Kanban/KanbanCol";
import TaskModal from "./components/TaskModal/TaskModal";

function KanbanBoard() {
    const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS as Task[]);
    const [modalTask, setModalTask] = useState<Task | null>(null);
    const [modalOpen, setModalOpen] = useState(false);

    const openModal = (task: Task | null = null) => {
        setModalTask(task);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalTask(null);
        setModalOpen(false);
    };

    const handleSave = (task: Task) => {
        setTasks((prev) => {
            const exists = prev.find((t) => t.id === task.id);
            return exists ? prev.map((t) => (t.id === task.id ? task : t)) : [...prev, task];
        });
    };

    const handleDelete = (id: string | number) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
    };

    const handleToggle = (id: string | number) => {
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    };

    const handleDrop = (col: string, e: React.DragEvent<HTMLDivElement>) => {
        const taskIdStr = e.dataTransfer.getData("taskId");
        if (!taskIdStr) return;
        const taskId = isNaN(Number(taskIdStr)) ? taskIdStr : Number(taskIdStr);
        setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, col } : t)));
    };

    const handleAddInCol = (col: string) => {
        openModal({
            id: "",
            title: "",
            desc: "",
            project: "Dev",
            priority: "medium",
            col,
            tags: [],
            due: "",
            done: false,
        });
    };

    return (
        <div
            style={{
                padding: "40px",
                width: "100%",
                boxSizing: "border-box",
                fontFamily: "system-ui, sans-serif",
            }}
        >
            <h1 style={{ marginBottom: "20px" }}>My Tasks</h1>
            <div style={{ display: "flex", gap: "20px", overflowX: "auto", paddingBottom: "20px" }}>
                {KANBAN_COLS.map((col) => (
                    <KanbanCol
                        key={col}
                        col={col}
                        tasks={tasks.filter((t) => t.col === col)}
                        onEdit={openModal}
                        onDelete={handleDelete}
                        onToggle={handleToggle}
                        onDrop={handleDrop}
                        onAddInCol={handleAddInCol}
                    />
                ))}
            </div>
            {modalOpen && <TaskModal task={modalTask} onSave={handleSave} onClose={closeModal} />}
        </div>
    );
}

export default KanbanBoard;
