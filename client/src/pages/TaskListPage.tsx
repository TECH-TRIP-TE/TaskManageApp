import { useEffect, useState } from "react";
import { getTasks } from "../features/task/taskApi";
import { addTask } from "../features/task/taskApi";
import type { Task } from "../features/task/taskTypes";
import AddTaskBar from "../features/task/components/AddTaskBar";
import TaskList from "../features/task/components/TaskList";
import SearchBar from "../features/task/components/SearchBar";
import { formatDate } from "../features/task/formatDate";



// テスト用データ（確認が終わったら消す）
// const DUMMY_TASKS: Task[] = [
//     { id: 1, title: "買い物に行く", done: false, detail: "!test1", dueDate: "2026-01-01" },
//     { id: 2, title: "レポートを書く", done: true, detail: "!test2", dueDate: "2026-01-02" },
//     { id: 3, title: "部屋の掃除", done: false, detail: "!test3", dueDate: "2026-01-03" },

// ];

export default function TaskListPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [searchKeyword, setSearchKeyword] = useState("");
    const [searchDone, setSearchDone] = useState("");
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
    function handleSearch(keyword: string, done: string) {
        setSearchKeyword(keyword);
        setSearchDone(done);
    }

    // 表示用の一覧（tasks は変えずに、条件に合うものだけ取り出す）
    // const visibleTasks = tasks.filter((task) => {
    //     const matchKeyword =
    //         searchKeyword === "" || task.title.includes(searchKeyword);
    //     const matchDone =
    //         searchDone === "" || String(task.done) === searchDone;
    //     return matchKeyword && matchDone;
    // });

    // 詳細ボタン押下時処理
    // function handleDetail() {

    // }

    // 追加ボタン押下時処理
    async function handleAdd() {
        try {
            const data = await addTask();
            setTasks([...data]);
        } catch {
            setError("サーバーに繋がりませんでした");
        }
    }

    // チェックボックス押下時処理
    function handleToggle(id: number) {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, done: !task.done } : task
            )
        )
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

            {/* {error !== "" && <p>{error}</p>} */}

            <div>
                <AddTaskBar onAdd={handleAdd} />
                <SearchBar onSearch={handleSearch} />
                <TaskList
                    tasks={tasks}
                    // onDetail={handleDetail}
                    onToggle={handleToggle}
                />
            </div>
        </div>
    );
}