export const today = () => new Date().toISOString().slice(0, 10);

export const isOverdue = (due: string | Date | null | undefined) => due && due < today();

export const fmtDate = (d: string | Date | null | undefined) => {
  if (!d) return "";
  const dt = new Date(d + "T00:00:00");
  return dt.toLocaleDateString("en-SG", { month: "short", day: "numeric" });
};