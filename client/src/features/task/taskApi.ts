import type { Task } from "./taskTypes";

export async function getTasks(): Promise<Task[]> {
    const res = await fetch("http://localhost:3000/api/tasks", {
        // credentials: "include",
    });
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error);
    }
    return data.tasks;
}

export async function addTask() {
    const res = await fetch("http://localhost:3000/api/tasks" {
        // credentials: "include",
    });
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error);
    }

    return data;
}
