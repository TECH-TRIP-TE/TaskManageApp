import type { Task } from "./taskTypes";

export async function getTasks(keyword: string = "", done: string = "", page: number = 1): Promise<{ tasks: Task[]; total: number }> {
    const params = new URLSearchParams();
    if (keyword !== "") {
        params.append("keyword", keyword);
    }
    if (done !== "") {
        params.append("done", done);
    }
    params.append("page", String(page));
    const res = await fetch(`http://localhost:3000/api/tasks?${params.toString()}`, {
        // credentials: "include",
    });
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error);
    }
    return data;
}

export async function addTask(title: string, detail: string, str_due_date: string) {
    const res = await fetch("http://localhost:3000/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // credentials: "include",
        body: JSON.stringify({ title: title, detail: detail, str_due_date: str_due_date }),
    });
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error);
    }

    return data;
}

export async function toggleDone(id: number) {
    const res = await fetch(`http://localhost:3000/api/tasks/${id}/done`, {
        method: "PATCH",
        // credentials: "include",
    });
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error);
    }

    return data;
}
