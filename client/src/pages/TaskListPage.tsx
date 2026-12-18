import { useEffect, useState } from "react";
import { getTasks, type Task } from "../features/task/taskApi";


type Task = {
    id: number;
    title: string;
    dueDate: string | null;
    done: boolean;
}

type User = {
    id: number;
    name: string;
}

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
                    key={tasks.id} 
                    tasks={tasks} 
                    onOpen={openDetail} 
                    onToggleDone={handleToggleDone} 
                />
            </div>
        </div>
    );
}