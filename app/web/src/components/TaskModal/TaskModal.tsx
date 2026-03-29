import React, { useState } from "react";
import { Task } from "../TaskCard/Task";
import { PROJECTS, PRIORITIES, COLS } from "../../common/constants/task.constants";
import {
    inputStyle,
    labelStyle,
    btnPrimary,
    btnSecondary,
    tagChip,
} from "../../common/styles/form.styles";

interface TaskModalProps {
    task?: Task | null;
    onSave: (task: Task) => void;
    onClose: () => void;
}

function TaskModal({ task, onSave, onClose }: TaskModalProps) {
    const [form, setForm] = useState<Partial<Task>>(
        task || {
            title: "",
            desc: "",
            project: "Dev",
            priority: "medium",
            col: "To Do",
            tags: [] as string[],
            due: "",
            done: false,
        },
    );
    const [tagInput, setTagInput] = useState("");

    const set = (k: keyof Task, v: any) => setForm((f) => ({ ...f, [k]: v }));

    const addTag = () => {
        const t = tagInput.trim();
        if (t && !(form.tags || []).includes(t)) set("tags", [...(form.tags || []), t]);
        setTagInput("");
    };

    const save = () => {
        if (!form.title?.trim()) return;
        onSave({ ...form, id: form.id || Date.now().toString() } as Task);
        onClose();
    };

    return (
        <div
            style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 999,
                backdropFilter: "blur(4px)",
            }}
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div
                style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 16,
                    padding: 28,
                    width: 480,
                    maxWidth: "95vw",
                    animation: "fadeIn 0.2s ease",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 20,
                    }}
                >
                    <h2 style={{ fontSize: 16, fontWeight: 600 }}>
                        {task?.id ? "Edit Task" : "New Task"}
                    </h2>
                    <button onClick={onClose} style={{ color: "var(--muted)", fontSize: 20 }}>
                        ×
                    </button>
                </div>

                {[
                    {
                        label: "Title",
                        el: (
                            <input
                                value={form.title}
                                onChange={(e) => set("title", e.target.value)}
                                style={inputStyle}
                                placeholder="Task title..."
                            />
                        ),
                    },
                    {
                        label: "Description",
                        el: (
                            <textarea
                                value={form.desc}
                                onChange={(e) => set("desc", e.target.value)}
                                rows={2}
                                style={{ ...inputStyle, resize: "vertical" }}
                                placeholder="Optional description..."
                            />
                        ),
                    },
                ].map(({ label, el }) => (
                    <label key={label} style={{ display: "block", marginBottom: 14 }}>
                        <div style={labelStyle}>{label}</div>
                        {el}
                    </label>
                ))}

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 14,
                        marginBottom: 14,
                    }}
                >
                    <label>
                        <div style={labelStyle}>Project</div>
                        <select
                            value={form.project}
                            onChange={(e) => set("project", e.target.value)}
                            style={inputStyle}
                        >
                            {PROJECTS.filter((p) => p !== "All").map((p) => (
                                <option key={p}>{p}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        <div style={labelStyle}>Priority</div>
                        <select
                            value={form.priority}
                            onChange={(e) => set("priority", e.target.value)}
                            style={inputStyle}
                        >
                            {Object.keys(PRIORITIES).map((k) => (
                                <option key={k} value={k}>
                                    {PRIORITIES[k as keyof typeof PRIORITIES].label}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label>
                        <div style={labelStyle}>Status</div>
                        <select
                            value={form.col}
                            onChange={(e) => set("col", e.target.value)}
                            style={inputStyle}
                        >
                            {COLS.map((c) => (
                                <option key={c}>{c}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        <div style={labelStyle}>Due Date</div>
                        <input
                            type="date"
                            value={(form.due as string) || ""}
                            onChange={(e) => set("due", e.target.value)}
                            style={inputStyle}
                        />
                    </label>
                </div>

                <label style={{ display: "block", marginBottom: 18 }}>
                    <div style={labelStyle}>Tags</div>
                    <div style={{ display: "flex", gap: 6 }}>
                        <input
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && addTag()}
                            style={{ ...inputStyle, flex: 1 }}
                            placeholder="Add tag…"
                        />
                        <button onClick={addTag} style={btnSecondary}>
                            Add
                        </button>
                    </div>
                    {(form.tags || []).length > 0 && (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
                            {(form.tags || []).map((t) => (
                                <span
                                    key={t}
                                    style={tagChip}
                                    onClick={() =>
                                        set(
                                            "tags",
                                            (form.tags || []).filter((x) => x !== t),
                                        )
                                    }
                                >
                                    {t} ×
                                </span>
                            ))}
                        </div>
                    )}
                </label>

                <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                    <button onClick={onClose} style={btnSecondary}>
                        Cancel
                    </button>
                    <button onClick={save} style={btnPrimary}>
                        Save Task
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TaskModal;
