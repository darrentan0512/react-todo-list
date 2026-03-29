import React, { useState } from "react";
import TaskCard from "../TaskCard/TaskCard";
import { KANBAN_COL_COLORS } from "../../common/constants/kanban.constant";
import styles from "./KanbanCol.module.css";
import { Task } from "../TaskCard/Task";

interface KanbanColProps {
    col: string;
    tasks: Task[];
    onEdit: (task: Task) => void;
    onDelete: (id: string | number) => void;
    onToggle: (id: string | number) => void;
    onDrop: (col: string, e: React.DragEvent<HTMLDivElement>) => void;
    onAddInCol: (col: string) => void;
}

function KanbanCol({ col, tasks, onEdit, onDelete, onToggle, onDrop, onAddInCol }: KanbanColProps) {
    const [over, setOver] = useState(false);
    const color = KANBAN_COL_COLORS[col as keyof typeof KANBAN_COL_COLORS] || "var(--accent)";

    return (
        <div
            className={`${styles.container} ${over ? styles.containerOver : ""}`}
            onDragOver={(e) => {
                e.preventDefault();
                setOver(true);
            }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => {
                setOver(false);
                onDrop(col, e);
            }}
            style={{ "--col-color": color } as React.CSSProperties}
        >
            <div className={styles.header}>
                <div className={styles.headerLeft}>
                    <div className={styles.colorDot} />
                    <span className={styles.title}>{col}</span>
                    <span className={styles.taskCount}>{tasks.length}</span>
                </div>
                <button
                    onClick={() => onAddInCol(col)}
                    className={styles.addButton}
                    title="Add task"
                >
                    +
                </button>
            </div>
            <div className={styles.listContainer}>
                {tasks.map((t) => (
                    <TaskCard
                        key={t.id}
                        task={t}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        onToggle={onToggle}
                        draggable
                        onDragStart={(e) => e.dataTransfer.setData("taskId", String(t.id))}
                    />
                ))}
                {tasks.length === 0 && <div className={styles.emptyText}>Drop tasks here</div>}
            </div>
        </div>
    );
}

export default KanbanCol;
