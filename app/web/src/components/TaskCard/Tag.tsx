import React from "react";

interface TagProps {
    label: string;
}

function Tag({ label }: TagProps) {
    return (
        <span style={{
            fontSize: 10, fontWeight: 500, padding: "2px 7px", borderRadius: 99,
            background: "var(--tag-bg)", color: "var(--accent)", letterSpacing: "0.03em",
        }}>{label}</span>
    );
}

export default Tag;