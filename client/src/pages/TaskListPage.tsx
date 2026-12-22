import { useEffect, useState } from "react";
import { getTasks } from "../features/task/taskApi";
import type { Task } from "../features/task/taskTypes";
import AddTaskBar from "../features/task/components/AddTaskBar";


// テスト用データ（確認が終わったら消す）
const DUMMY_TASKS: Task[] = [
    { id: 1, title: "買い物に行く", done: false, detail: "!test1", dueDate: "2026-01-01" },
    { id: 2, title: "レポートを書く", done: true, detail: "!test2", dueDate: "2026-01-02" },
    { id: 3, title: "部屋の掃除", done: false, detail: "!test3", dueDate: "2026-01-03" },

];

export default function TaskListPage() {
    const [tasks, setTasks] = useState<Task[]>(DUMMY_TASKS);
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

    // // 検索ボタン押下時処理
    // async function handleSearch(keyword: string, done: string) {
    //     const params = new URLSearchParams();
    //     if (keyword !== "") params.append("keyword", keyword);
    //     if (done !== "") params.append("done", done);

    //     const url = `http://localhost:3000/api/tasks?${params.toString()}`;
    //     console.log(url);

    //     try {
    //         const res = await fetch(url, {
    //             method: "GET",
    //             credentials: "include",
    //         });

    //         const tasks = await res.json();

    //         if (!res.ok) {
    //             setError(tasks.error);
    //             return;
    //         }

    //         setError("");
    //         setTasks(tasks);
    //     } catch {
    //         setError("サーバーに繋がりませんでした");
    //     }
    // }

    // 追加ボタン押下時処理
    function handleAdd(title: string, detail: string, dueDate: string) {
        const newTask: Task = {
            id: Date.now(),
            title,
            dueDate,
            detail,
            done: false,
        };
        setTasks([...tasks, newTask]);
    }

    // 後々認証条件で切り分けを行う
    useEffect(() => {
        // loadTasks();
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
                {/* <SearchBar onSearch={handleSearch} /> */}
                <AddTaskBar onAdd={handleAdd} />
                <ul>
                    {tasks.map((task) => (
                        <li key={task.id}>
                            {task.title}
                        </li>
                    ))}
                </ul>
                {/* <TaskList
                    tasks={tasks}
                    onOpen={openDetail}
                    onToggleDone={handleToggleDone}
                /> */}
            </div>
        </div>
    );
}