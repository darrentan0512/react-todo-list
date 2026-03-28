"use client";
import React, { useState } from 'react';
import TaskCard, { Task } from './components/TaskCard/TaskCard';
import { INITIAL_TASKS } from './common/constants/task.constants';

function App() {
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

    return (
        <div style={{ padding: "40px", maxWidth: "600px", margin: "0 auto", fontFamily: "system-ui, sans-serif" }}>
            <h1 style={{ marginBottom: "20px" }}>My Tasks</h1>
            <div>
                {tasks.map(task => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        onToggle={handleToggle}
                    />
                ))}
            </div>
        </div>
    );
}

export default App;
