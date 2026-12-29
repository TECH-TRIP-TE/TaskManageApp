import type { Task } from "./taskTypes";

// 一覧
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

// 追加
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

// 完了・未完了切り替え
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

// 詳細
export async function getTaskDetail(id: number): Promise<Task> {
    const res = await fetch(`http://localhost:3000/api/tasks/${id}`, {
        // credentials: "include",
    });
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error);
    }

    return data.task;
}

// 更新
export async function updateTask(id: number, title: string, detail: string, str_due_date: string) {
    const res = await fetch(`http://localhost:3000/api/tasks/${id}`, {
        method: "PUT",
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

// 削除
export async function deleteTask(id: number) {
    const res = await fetch(`http://localhost:3000/api/tasks/${id}`, {
        method: "DELETE"
    });

    if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error);
    }
}
