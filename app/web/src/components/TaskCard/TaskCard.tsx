import React from "react";
import PriorityBadge from "../PriorityBadge";
import Tag from "../Tag";
import { isOverdue, fmtDate } from "../../common/utils/date.utils";
import { Task } from "./Task";

export interface TaskCardProps {
    task: Task;
    onEdit: (task: Task) => void;
    onDelete: (id: string | number) => void;
    onToggle: (id: string | number) => void;
    draggable?: boolean;
    onDragStart?: React.DragEventHandler<HTMLDivElement>;
}

function TaskCard({ task, onEdit, onDelete, onToggle, draggable, onDragStart }: TaskCardProps) {
    const overdue = !task.done && isOverdue(task.due);
    return (
        <div
            draggable={draggable}
            onDragStart={onDragStart}
            onClick={() => onEdit(task)}
            style={{
                background: "var(--surface2)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "14px 16px",
                marginBottom: 10,
                cursor: "grab",
                animation: "fadeIn 0.25s ease",
                transition: "box-shadow 0.15s, transform 0.15s",
                boxShadow: task.done ? "none" : "var(--shadow)",
                opacity: task.done ? 0.55 : 1,
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 6px 32px rgba(108,99,255,0.18)";
                e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = task.done ? "none" : "var(--shadow)";
                e.currentTarget.style.transform = "translateY(0)";
            }}
        >
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggle(task.id);
                    }}
                    style={{
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        border: `2px solid ${task.done ? "var(--accent)" : "var(--border)"}`,
                        background: task.done ? "var(--accent)" : "transparent",
                        flexShrink: 0,
                        marginTop: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.15s",
                    }}
                >
                    {task.done && <span style={{ color: "#fff", fontSize: 10 }}>✓</span>}
                </button>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                        style={{
                            fontSize: 14,
                            fontWeight: 500,
                            marginBottom: 4,
                            lineHeight: 1.4,
                            textDecoration: task.done ? "line-through" : "none",
                            color: task.done ? "var(--muted)" : "var(--text)",
                        }}
                    >
                        {task.title}
                    </div>
                    {task.desc && (
                        <div
                            style={{
                                fontSize: 12,
                                color: "var(--muted)",
                                marginBottom: 8,
                                lineHeight: 1.5,
                            }}
                        >
                            {task.desc}
                        </div>
                    )}
                    <div
                        style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "center" }}
                    >
                        <PriorityBadge priority={task.priority} />
                        {task.tags.map((t) => (
                            <Tag key={t} label={t} />
                        ))}
                    </div>
                </div>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(task.id);
                    }}
                    style={{
                        color: "var(--muted)",
                        fontSize: 16,
                        lineHeight: 1,
                        padding: "0 2px",
                        flexShrink: 0,
                        opacity: 0.5,
                        transition: "opacity 0.15s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
                >
                    ×
                </button>
            </div>
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: 10,
                    fontSize: 11,
                    color: overdue ? "var(--accent2)" : "var(--muted)",
                }}
            >
                <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{task.project}</span>
                {task.due && (
                    <span>
                        {overdue && "⚠ "}
                        {fmtDate(task.due)}
                    </span>
                )}
            </div>
        </div>
    );
}

export default TaskCard;
