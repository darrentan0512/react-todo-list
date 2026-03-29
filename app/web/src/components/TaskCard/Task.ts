export interface Task {
    id: string | number;
    title: string;
    desc?: string;
    done: boolean;
    due?: string | Date | null;
    priority: string;
    tags: string[];
    project: string;
    col: string;
}
