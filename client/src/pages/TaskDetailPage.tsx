import { useEffect, useState } from "react";
import { useParams, Link, isRouteErrorResponse, useNavigate } from "react-router-dom";
import type { Task } from "../features/task/taskTypes";
import { getTaskDetail, updateTask, deleteTask } from "../features/task/taskApi";
import TaskDetail from "../features/task/components/TaskDetail";
import TaskEditForm from "../features/task/components/TaskEditForm";

export default function TaskDetailPage() {
    const [task, setTask] = useState<Task | null>(null);
    const [error, setError] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [saveError, setSaveError] = useState("");
    const [deleteError, setDeleteError] = useState("");
    const navigate = useNavigate();
    const { taskId } = useParams();
    const id = Number(taskId);

    async function loadTaskDetail() {
        try {
            const data = await getTaskDetail(id);
            setTask(data);
            setError("");
        } catch {
            setError("タスクが見つかりません。削除されたか、閲覧する権限がありません。");
        }
    }

    // 編集ボタン押下時処理
    function handleEdit() {
        setSaveError("");
        setIsEditing(true);
    }

    // キャンセルボタン押下時処理
    function handleCancel() {
        setIsEditing(false);
    }

    // 保存ボタン押下時処理
    async function handleSave(title: string, detail: string, dueDate: string) {
        try {
            setSaveError("");
            await updateTask(id, title, detail, dueDate);
            await loadTaskDetail();
            setIsEditing(false);
        } catch (e) {
            if (e instanceof Error && e.name === "Error") {
                setSaveError(e.message);
            } else {
                setSaveError("更新に失敗しました。時間をおいて再度お試しください。");
            }
        }
    }

    // 削除ボタン押下時処理
    async function handleDelete() {
        const ok = window.confirm(
            "このタスクを削除しますか？\nコメントもすべて削除され、元に戻せません。"
        );
        if (!ok) return;

        try {
            setDeleteError("");
            await deleteTask(id);
            navigate("/tasks", { replace: true });
        } catch (e) {
            if (e instanceof Error) {
                setDeleteError(e.message);
            } else {
                setDeleteError("削除に失敗しました。時間をおいて再度お試しください。");
            }
        }
    }


    useEffect(() => {
        loadTaskDetail()
    }, [taskId]);



    if (error !== "") {
        return (
            <>
                <p className="error-message">{error}</p>
            </>
        );
    }

    if (task === null) {
        return <p>読み込み中…</p>
    }

    return (
        <div>
            <h1>タスクの詳細</h1>
            <Link to="/tasks">一覧に戻る</Link>

            {isEditing ? (
                <>
                    {saveError !== "" && <p className="error-message">{saveError}</p>}
                    <TaskEditForm
                        task={task}
                        onSave={handleSave}
                        onCancel={handleCancel}
                    />
                </>
            ) : (
                <>
                    <button type="button" onClick={handleEdit}>編集</button>
                    <button type="button" onClick={handleDelete}>削除</button>
                    {deleteError !== "" && <p className="error-message">{deleteError}</p>}
                    <TaskDetail task={task} />
                </>
            )}
            <Link to="/tasks">一覧に戻る</Link>
        </div>
    )
}