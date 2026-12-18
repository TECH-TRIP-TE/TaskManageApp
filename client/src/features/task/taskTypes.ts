export type Task = {
    id: number;
    title: string;
    detail: string | null;
    dueDate: string | null;
    done: boolean;
};