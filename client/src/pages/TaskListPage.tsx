import { useEffect, useState } from "react";
import { getTasks } from "../features/task/taskApi";
import { addTask } from "../features/task/taskApi";
import { toggleDone } from "../features/task/taskApi";
import type { Task } from "../features/task/taskTypes";
import AddTaskBar from "../features/task/components/AddTaskBar";
import TaskList from "../features/task/components/TaskList";
import SearchBar from "../features/task/components/SearchBar";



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
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [addError, setAddError] = useState("");



    async function loadTasks(keyword: string = "", done: string = "", newPage: number = 1) {
        try {
            const data = await getTasks(keyword, done, newPage);
            setTasks(data.tasks);
            setPage(newPage);
            setTotal(data.total);
            setError("");
        } catch {
            setError("サーバーに繋がりませんでした");
        }
    }

    // 検索ボタン押下時処理
    function handleSearch(keyword: string, done: string) {
        setSearchKeyword(keyword);
        setSearchDone(done);
        loadTasks(keyword, done);
    }


    // 詳細ボタン押下時処理
    // function handleDetail() {

    // }

    // 追加ボタン押下時処理
    async function handleAdd(title: string, detail: string, str_due_date: string) {
        try {
            setAddError("");
            await addTask(title, detail, str_due_date);
            await loadTasks(searchKeyword, searchDone);
        } catch (e) {
            if (e instanceof Error && e.name === "Error") {
                setAddError(e.message);
            } else {
                setAddError("サーバーに繋がりませんでした");
            }
        }
    }

    // チェックボックス押下時処理
    async function handleToggle(id: number) {
        try {
            await toggleDone(id);
            await loadTasks(searchKeyword, searchDone, page);
        } catch {
            setError("サーバーに繋がりませんでした");
        }
    }

    // ページ切り替えボタン押下時処理
    async function handlePageChange(newPage: number) {
        try {
            loadTasks(searchKeyword, searchDone, newPage);
        } catch {
            setError("サーバーに繋がりませんでした");
        }
    }

    // 後々認証条件で切り分けを行う
    useEffect(() => {
        loadTasks();
    }, []);

    if (error !== "") {
        return (
            <>
                <p className="error-message">{error}</p>
            </>
        );
    }


    return (
        <div>
            <h1>タスク一覧</h1>

            {/* <p>
                {user.name} さんでログイン中
                <button onClick={handleLogout}>ログアウト</button>
            </p> */}



            <div>
                {addError !== "" && <p className="error-message">{addError}</p>}
                <AddTaskBar onAdd={handleAdd} />
                <SearchBar onSearch={handleSearch} />
                {page > 1 &&
                    <button onClick={() => handlePageChange(page - 1)}>＜＜{page - 1}</button>
                }
                {page * 20 < total &&
                    <button onClick={() => handlePageChange(page + 1)}>{page + 1}＞＞</button>
                }
                <div>
                    件数：{total} 件
                </div>
                {tasks.length === 0 ? (
                    error === "" && <p>条件に一致するタスクはありません</p>
                ) : (
                    <TaskList
                        tasks={tasks}
                        // onDetail={handleDetail}
                        onToggle={handleToggle}
                    />
                )}
            </div>

            {page > 1 &&
                <button onClick={() => handlePageChange(page - 1)}>＜＜{page - 1}</button>
            }
            {page * 20 < total &&
                <button onClick={() => handlePageChange(page + 1)}>{page + 1}＞＞</button>
            }
            <div>
                件数：{total} 件
            </div>
        </div>
    );
}