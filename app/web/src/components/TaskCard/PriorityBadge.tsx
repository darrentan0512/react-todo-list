import { PRIORITIES } from "../../common/constants/task.constants";

interface PriorityBadgeProps {
    priority: string;
}

const getSpanStyle = (p: { color: string; bg: string }): React.CSSProperties => ({
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
    padding: "2px 8px",
    borderRadius: 99,
    color: p.color,
    background: p.bg,
});

function PriorityBadge({ priority }: PriorityBadgeProps) {
    const p = PRIORITIES[priority as keyof typeof PRIORITIES] || PRIORITIES.low;
    return <span style={getSpanStyle(p)}>{p.label}</span>;
}

export default PriorityBadge;