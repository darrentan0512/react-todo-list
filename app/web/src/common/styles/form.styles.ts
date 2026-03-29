import type { CSSProperties } from "react";

export const inputStyle: CSSProperties = {
    width: "100%",
    background: "var(--surface2)",
    border: "1px solid var(--border)",
    borderRadius: 8,
    padding: "8px 12px",
    color: "var(--text)",
    fontSize: 13,
    outline: "none",
};

export const labelStyle: CSSProperties = {
    fontSize: 11,
    fontWeight: 600,
    color: "var(--muted)",
    textTransform: "uppercase",
    letterSpacing: "0.07em",
    marginBottom: 6,
};

export const btnPrimary: CSSProperties = {
    background: "var(--accent)",
    color: "#fff",
    borderRadius: 8,
    padding: "8px 18px",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    transition: "opacity 0.15s",
};

export const btnSecondary: CSSProperties = {
    background: "var(--surface2)",
    color: "var(--text)",
    border: "1px solid var(--border)",
    borderRadius: 8,
    padding: "8px 14px",
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
};

export const tagChip: CSSProperties = {
    fontSize: 11,
    padding: "3px 9px",
    borderRadius: 99,
    background: "var(--tag-bg)",
    color: "var(--accent)",
    cursor: "pointer",
};
