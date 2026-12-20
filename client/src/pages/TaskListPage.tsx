import { useEffect, useState } from "react";
import { getTasks } from "../features/task/taskApi";
import { Task } from "../features/task/taskTypes";

export default function TaskListPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [error, setError] = useState("");



    async function loadTasks() {
        try {
            const tasks = await getTasks();
            setTasks(tasks);
            setError("");
        } catch {
            setError("サーバーに繋がりませんでした");
        }
    }

    // 検索ボタン押下時処理
    async function handleSearch(keyword: string, done: string) {
        const params = new URLSearchParams();
        if (keyword !== "") params.append("keyword", keyword);
        if (done !== "") params.append("done", done);

        const url = `http://localhost:3000/api/tasks?${params.toString()}`;
        console.log(url);

        try {
            const res = await fetch(url, {
                method: "GET",
                credentials: "include",
            });

            const tasks = await res.json();

            if (!res.ok) {
                setError(tasks.error);
                return;
            }

            setError("");
            setTasks(tasks);
        } catch {
            setError("サーバーに繋がりませんでした");
        }
    }

    // 後々認証条件で切り分けを行う
    useEffect(() => {
        loadTasks();
    }, []);

    return (
        <div>
            <h1>タスク一覧</h1>

            {/* <p>
                {user.name} さんでログイン中
                <button onClick={handleLogout}>ログアウト</button>
            </p> */}

            {error !== "" && <p>{error}</p>}

            <div>
                <SearchBar onSearch={handleSearch} />
                <AddTaskBar onAdd={handleAdd} />
                <TaskList
                    tasks={tasks}
                    onOpen={openDetail}
                    onToggleDone={handleToggleDone}
                />
            </div>
        </div>
    );
}